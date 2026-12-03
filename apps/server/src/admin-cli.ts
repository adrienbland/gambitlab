// Creates or changes the admin account. The password is typed here and never leaves this machine.
//   docker exec -it gambitlab_server node apps/server/dist/admin-cli.js
import path from "node:path";
import { fileURLToPath } from "node:url";
import { writeAdminAccount } from "./admin.js";

const MIN_LENGTH = 12;
const file = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../data/admin.json");

if (!process.stdin.isTTY) {
  console.error("À lancer dans un terminal : docker exec -it gambitlab_server ...");
  process.exit(1);
}

// Own key handling, so that typed passwords show as stars
const keys: string[] = [];
let wake: (() => void) | null = null;
process.stdin.setRawMode(true);
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => {
  // Drop escape sequences (arrows, paste markers) and the second half of CR LF
  const text = String(chunk).replace(/\x1b\[[0-9;]*[A-Za-z~]/g, "").replace(/\r\n/g, "\r");
  keys.push(...text);
  wake?.();
});
const nextKey = async (): Promise<string> => {
  while (keys.length === 0) await new Promise<void>((resolve) => (wake = resolve));
  return keys.shift()!;
};

async function ask(label: string, secret = false): Promise<string> {
  process.stdout.write(label);
  const typed: string[] = [];
  for (;;) {
    const key = await nextKey();
    if (key === "\x03" || key === "\x04") {
      process.stdout.write("\nAnnulé.\n");
      process.exit(1);
    }
    if (key === "\r" || key === "\n") {
      if (typed.length === 0) continue; // stray line break after a paste
      process.stdout.write("\n");
      return typed.join("").normalize("NFC");
    }
    if (key === "\x7f" || key === "\b") {
      if (typed.pop() !== undefined) process.stdout.write("\b \b");
    } else if (key >= " ") {
      typed.push(key);
      process.stdout.write(secret ? "*" : key);
    }
  }
}

let user = "";
while (!/^[A-Za-z0-9._-]{3,32}$/.test(user)) {
  user = (await ask("Identifiant admin (3 à 32 lettres, chiffres, . _ -) : ")).trim();
}

for (;;) {
  const password = await ask(`Mot de passe (${MIN_LENGTH} caractères minimum) : `, true);
  const count = [...password].length;
  if (count < MIN_LENGTH) {
    console.log(`Trop court : ${count} caractères, il en faut au moins ${MIN_LENGTH}. Recommence.`);
    continue;
  }
  const again = await ask("Encore une fois : ", true);
  if (password === again) {
    writeAdminAccount(file, user, password);
    break;
  }
  const other = [...again].length;
  console.log(
    other === count
      ? `Les deux saisies ont ${count} caractères mais ne sont pas identiques. Recommence.`
      : `Première saisie : ${count} caractères, deuxième : ${other}. Recommence.`,
  );
}
console.log("Compte admin enregistré.");
process.exit(0);
