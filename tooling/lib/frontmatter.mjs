import { readFile } from "node:fs/promises";

function parseScalar(value) {
  const trimmed = value.trim();
  if (trimmed === "true") return true;
  if (trimmed === "false") return false;
  if (trimmed === "null") return null;
  if (/^-?\d+(\.\d+)?$/.test(trimmed)) return Number(trimmed);
  if ((trimmed.startsWith('"') && trimmed.endsWith('"')) || (trimmed.startsWith("'") && trimmed.endsWith("'"))) {
    return trimmed.slice(1, -1);
  }
  return trimmed;
}

export async function readFrontmatter(filePath) {
  const text = await readFile(filePath, "utf8");
  const lines = text.replaceAll("\r\n", "\n").split("\n");
  if (lines[0] !== "---") throw new Error("missing opening frontmatter delimiter");

  const end = lines.indexOf("---", 1);
  if (end < 0) throw new Error("missing closing frontmatter delimiter");

  const data = {};
  let listKey = null;
  for (const line of lines.slice(1, end)) {
    if (!line.trim() || line.trimStart().startsWith("#")) continue;
    const keyMatch = line.match(/^([a-zA-Z0-9-]+):(?:\s*(.*))?$/);
    if (keyMatch) {
      const [, key, raw = ""] = keyMatch;
      if (raw === "") {
        data[key] = [];
        listKey = key;
      } else {
        data[key] = parseScalar(raw);
        listKey = null;
      }
      continue;
    }

    const itemMatch = line.match(/^\s{2}-\s+(.+)$/);
    if (itemMatch && listKey) {
      data[listKey].push(parseScalar(itemMatch[1]));
      continue;
    }

    throw new Error(`unsupported frontmatter syntax: ${line}`);
  }

  return { data, body: lines.slice(end + 1).join("\n"), text };
}

export function skillIdFromRoute(route) {
  return String(route).split(":", 1)[0].trim();
}
