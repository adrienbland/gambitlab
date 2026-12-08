// Gives a player a special #number (letters too: "CEO"), instead of their 4 random digits.
//   docker exec gambitlab_server node apps/server/dist/tag-cli.js <pseudo or id> <TAG>
import path from "node:path";
import { fileURLToPath } from "node:url";
import Database from "better-sqlite3";
import { nameKey } from "./accounts.js";

const [who, raw] = process.argv.slice(2);
const tag = (raw ?? "").toUpperCase();
if (!who || !/^[A-Z0-9]{2,6}$/.test(tag)) {
  console.error("Usage : node apps/server/dist/tag-cli.js <pseudo ou id> <NUMÉRO> (2 à 6 lettres ou chiffres)");
  process.exit(1);
}
const db = new Database(path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../data/gambitlab.db"));
const users = db.prepare("SELECT id, name, tag FROM users WHERE id = ? OR name_key = ?").all(who, nameKey(who)) as { id: string; name: string; tag: string }[];
if (users.length !== 1) {
  console.error(users.length ? `Plusieurs comptes : ${users.map((u) => `${u.name}#${u.tag} (${u.id})`).join(", ")}. Donne l'id.` : "Aucun compte.");
  process.exit(1);
}
const u = users[0]!;
const other = db.prepare("SELECT id FROM users WHERE name_key = ? AND tag = ? AND id != ?").get(nameKey(u.name), tag, u.id);
if (other) {
  console.error(`${u.name}#${tag} est déjà pris.`);
  process.exit(1);
}
db.prepare("UPDATE users SET tag = ? WHERE id = ?").run(tag, u.id);
console.log(`${u.name}#${u.tag} → ${u.name}#${tag}`);
