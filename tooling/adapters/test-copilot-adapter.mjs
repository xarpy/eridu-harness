import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { doctor, install, resolveLayout, uninstall, update } from "../../adapters/copilot/lib.mjs";

const temporaryRoot = await mkdtemp(path.join(tmpdir(), "eridu-copilot-adapter-"));
const workspace = path.join(temporaryRoot, "consumer-project");
await mkdir(workspace, { recursive: true });
const workspaceLayout = resolveLayout({ scope: "workspace", target: workspace });

await assert.rejects(install(workspaceLayout), /rerun with --yes/);

const installed = await install(workspaceLayout, { yes: true });
assert.equal(installed.scope, "workspace");
assert.equal(installed.files.length, 17);
assert.equal(installed.files.filter((item) => item.path.startsWith("agents/")).length, 6);
assert.equal(installed.files.filter((item) => item.path.startsWith("skills/")).length, 10);
assert.equal(installed.files.some((item) => /eval|criteria|validation/i.test(item.path)), false);

const githubRoot = path.join(workspace, ".github");
const manifestPath = path.join(githubRoot, ".eridu-harness-copilot.json");
const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
assert.equal(manifest.files.length, 17);

const enkiPath = path.join(githubRoot, "agents/enki.agent.md");
const originalEnki = await readFile(enkiPath, "utf8");
assert.match(originalEnki, /target: github-copilot/);
assert.match(originalEnki, /strict-tools-list: true/);
assert.match(originalEnki, /  - "agent"/);
assert.match(originalEnki, /  - "task-discovery"/);
assert.doesNotMatch(originalEnki, /\.\.\/constitution|\.\.\/contracts/);

const instructions = await readFile(path.join(githubRoot, "instructions/eridu.instructions.md"), "utf8");
assert.match(instructions, /applyTo: "\*\*"/);
assert.match(instructions, /human authorizes impact/);

const healthy = await doctor(workspaceLayout);
assert.equal(healthy.ok, true, healthy.errors.join("\n"));

const customAgent = path.join(githubRoot, "agents/custom.agent.md");
await writeFile(customAgent, "user-owned\n");
await update(workspaceLayout, { yes: true });
assert.equal(await readFile(customAgent, "utf8"), "user-owned\n");

await writeFile(enkiPath, `${originalEnki}\nlocal drift\n`);
const unhealthy = await doctor(workspaceLayout);
assert.equal(unhealthy.ok, false);
assert.match(unhealthy.errors.join("\n"), /managed file has local drift/);
await assert.rejects(update(workspaceLayout, { yes: true }), /local drift/);
await assert.rejects(uninstall(workspaceLayout, { yes: true }), /local drift/);

await writeFile(enkiPath, originalEnki);
const removed = await uninstall(workspaceLayout, { yes: true });
assert.equal(removed.removed, 17);
assert.equal(await readFile(customAgent, "utf8"), "user-owned\n");
await assert.rejects(readFile(manifestPath, "utf8"), { code: "ENOENT" });
await assert.rejects(readFile(enkiPath, "utf8"), { code: "ENOENT" });

const collisionWorkspace = path.join(temporaryRoot, "collision-project");
const collisionAgent = path.join(collisionWorkspace, ".github/agents/enki.agent.md");
await mkdir(path.dirname(collisionAgent), { recursive: true });
await writeFile(collisionAgent, "preexisting\n");
const collisionLayout = resolveLayout({ scope: "workspace", target: collisionWorkspace });
await assert.rejects(install(collisionLayout, { yes: true }), /refusing to overwrite unmanaged file/);
assert.equal(await readFile(collisionAgent, "utf8"), "preexisting\n");

const symlinkTarget = path.join(temporaryRoot, "symlink-real-target");
const symlinkRoot = path.join(temporaryRoot, "symlink-copilot-home");
await mkdir(symlinkTarget, { recursive: true });
await symlink(symlinkTarget, symlinkRoot, "dir");
const symlinkLayout = resolveLayout({ scope: "user", target: symlinkRoot });
await assert.rejects(install(symlinkLayout, { yes: true }), /symlink is not allowed as destination root/);

const userTarget = path.join(temporaryRoot, "copilot-home");
const userLayout = resolveLayout({ scope: "user", target: userTarget });
await install(userLayout, { yes: true });
assert.match(await readFile(path.join(userTarget, "agents/enki.agent.md"), "utf8"), /target: github-copilot/);
assert.match(await readFile(path.join(userTarget, "skills/verify-result/SKILL.md"), "utf8"), /name: verify-result/);
assert.equal((await doctor(userLayout)).ok, true);
await uninstall(userLayout, { yes: true });

process.stdout.write("PASS Copilot adapter: install, update, doctor, drift protection, collision protection and uninstall\n");
