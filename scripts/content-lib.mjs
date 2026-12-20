import fs from 'node:fs';
import path from 'node:path';
export function jsonFiles(root) {
  if (!fs.existsSync(root)) return [];
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => {
    const full = path.join(root, entry.name);
    return entry.isDirectory() ? jsonFiles(full) : entry.isFile() && entry.name.endsWith('.json') ? [full] : [];
  }).sort();
}
export function readJsonFiles(root) {
  return jsonFiles(root).flatMap(file => {
    try { const value = JSON.parse(fs.readFileSync(file, 'utf8')); return Array.isArray(value) ? value.map(item => ({ ...item, __file: file })) : [{ ...value, __file: file }]; }
    catch (error) { throw new Error(`${file}: invalid JSON (${error.message})`, { cause: error }); }
  });
}
