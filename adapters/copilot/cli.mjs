#!/usr/bin/env node
import process from "node:process";
import { doctor, install, resolveLayout, uninstall, update } from "./lib.mjs";

function usage() {
  return `Eridu Harness — GitHub Copilot adapter

Usage:
  node adapters/copilot/cli.mjs <install|update|doctor|uninstall> [options]

Options:
  --scope <user|workspace>  Installation scope (default: user)
  --target <path>           Copilot home or workspace project root
  --yes                     Confirm a mutating operation
  --json                    Emit machine-readable output
  --help                    Show this help
`;
}

function parseArgs(args) {
  const result = { command: null, scope: "user", target: undefined, yes: false, json: false, help: false };
  const rest = [...args];
  result.command = rest.shift() ?? null;
  while (rest.length) {
    const key = rest.shift();
    if (key === "--yes") result.yes = true;
    else if (key === "--json") result.json = true;
    else if (key === "--help" || key === "-h") result.help = true;
    else if (key === "--scope" || key === "--target") {
      const value = rest.shift();
      if (!value) throw new Error(`${key} requires a value`);
      result[key.slice(2)] = value;
    } else throw new Error(`unknown option: ${key}`);
  }
  return result;
}

function print(value, json) {
  if (json) process.stdout.write(`${JSON.stringify(value, null, 2)}\n`);
  else if (typeof value === "string") process.stdout.write(`${value}\n`);
  else process.stdout.write(`${JSON.stringify(value, null, 2)}\n`);
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help || !args.command) {
    process.stdout.write(usage());
    process.exitCode = args.command ? 0 : 2;
    return;
  }
  if (!['install', 'update', 'doctor', 'uninstall'].includes(args.command)) throw new Error(`unknown command: ${args.command}`);

  const layout = resolveLayout({ scope: args.scope, target: args.target });
  if (args.command === "install") {
    const manifest = await install(layout, { yes: args.yes });
    print({ status: "installed", destination: layout.base, files: manifest.files.length, source_fingerprint: manifest.source_fingerprint }, args.json);
  } else if (args.command === "update") {
    const manifest = await update(layout, { yes: args.yes });
    print({ status: "updated", destination: layout.base, files: manifest.files.length, source_fingerprint: manifest.source_fingerprint }, args.json);
  } else if (args.command === "doctor") {
    const report = await doctor(layout);
    print({ status: report.ok ? "healthy" : "unhealthy", destination: layout.base, errors: report.errors, warnings: report.warnings }, args.json);
    if (!report.ok) process.exitCode = 1;
  } else {
    const result = await uninstall(layout, { yes: args.yes });
    print({ status: "uninstalled", ...result }, args.json);
  }
}

main().catch((error) => {
  process.stderr.write(`Eridu Copilot adapter error: ${error.message}\n`);
  process.exitCode = 1;
});
