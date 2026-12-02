// Creates or changes the admin account. The password is typed here and never leaves this machine.
//   docker exec -it gambitlab_server node apps/server/dist/admin-cli.js
import path from "node:path";
import readline from "node:readline";
import { Writable } from "node:stream";
import { fileURLToPath } from "node:url";
import { writeAdminAccount } from "./admin.js";

const file = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../data/admin.json");
let hidden = false;
const output = new Writable({
  write(chunk, _enc, done) {
    if (!hidden) process.stdout.write(chunk);
    done();
  },
});
const rl = readline.createInterface({ input: process.stdin, output, terminal: true });
const ask = (label: string, secret = false) =>
  new Promise<string>((resolve) => {
    // The label must be readline's own prompt: in a terminal it erases anything else on the line
    rl.question(label, (answer) => {
      hidden = false;
      if (secret) process.stdout.write("\n");
      resolve(answer);
    });
    hidden = secret;
  });

const user = (await ask("Identifiant admin : ")).trim();
const password = await ask("Mot de passe (12 caractères minimum) : ", true);
const again = await ask("Encore une fois : ", true);
rl.close();
if (!/^[A-Za-z0-9._-]{3,32}$/.test(user)) {
  console.error("Identifiant invalide (3 à 32 lettres, chiffres, . _ -).");
  process.exit(1);
}
if (password.length < 12 || password !== again) {
  console.error(password !== again ? "Les mots de passe diffèrent." : "Mot de passe trop court.");
  process.exit(1);
}
writeAdminAccount(file, user, password);
console.log("Compte admin enregistré.");
