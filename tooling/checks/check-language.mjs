import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const allowedPortuguese = new Set(["evals/language.json", "tooling/checks/check-language.mjs"]);
const ignoredDirectories = new Set([".git", "node_modules"]);
const inspectedExtensions = new Set([".md", ".json", ".mjs", ".js", ".yml", ".yaml"]);
const portuguesePattern = /[ãõáéíóúâêôç]|\b(?:não|você|usuário|usuários|arquivo|arquivos|etapa|implementação|revisão|segurança|permissão|conclusão|evidência|falha|pendente|aprovado|bloqueado|executar|responder|idioma|mudança|decisão|projeto|contribuição|próximo)\b/iu;

async function walk(directory) {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (ignoredDirectories.has(entry.name)) continue;
    const absolute = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await walk(absolute));
    else if (entry.isFile() && inspectedExtensions.has(path.extname(entry.name))) files.push(absolute);
  }
  return files;
}

const failures = [];
for (const absolute of await walk(root)) {
  const relative = path.relative(root, absolute).split(path.sep).join("/");
  if (allowedPortuguese.has(relative)) continue;
  const lines = (await readFile(absolute, "utf8")).split(/\r?\n/);
  for (const [index, line] of lines.entries()) {
    if (portuguesePattern.test(line)) failures.push(`${relative}:${index + 1}: ${line.trim()}`);
  }
}

if (failures.length) {
  process.stderr.write("FAIL unintended Portuguese text outside the controlled language fixture:\n");
  for (const failure of failures) process.stderr.write(`  ${failure}\n`);
  process.exitCode = 1;
} else {
  process.stdout.write("PASS canonical language: English-only sources with one controlled Portuguese fixture\n");
}
