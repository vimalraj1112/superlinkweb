#!/usr/bin/env node
/**
 * Sets up the admin login. Run it yourself:  npm run admin:setup
 *
 * Asks for the admin email and a password (hidden while you type), then writes
 * ADMIN_EMAIL, ADMIN_PASSWORD_HASH and ADMIN_SESSION_SECRET into .env.local.
 * Only those three lines are added or replaced; everything else is kept.
 * The password itself is never stored, only its scrypt hash.
 */
import { randomBytes, scryptSync } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import readline from "node:readline";

const FILE = ".env.local";

function ask(question, hidden = false) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    if (hidden) {
      rl._writeToOutput = (s) => {
        if (s.includes(question)) rl.output.write(s);
        else if (s.includes("\n") || s.includes("\r")) rl.output.write("\n");
        else rl.output.write("*");
      };
    }
    rl.question(question, (answer) => {
      rl.close();
      resolve(answer.trim());
    });
  });
}

const email = await ask("Admin email: ");
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  console.error("That does not look like an email address. Nothing was changed.");
  process.exit(1);
}
const password = await ask("New admin password (min 10 characters): ", true);
if (password.length < 10) {
  console.error("Password must be at least 10 characters. Nothing was changed.");
  process.exit(1);
}
const again = await ask("Type the password again: ", true);
if (again !== password) {
  console.error("Passwords did not match. Nothing was changed.");
  process.exit(1);
}

const salt = randomBytes(16);
const hash = scryptSync(password, salt, 64, { N: 16384, r: 8, p: 1 });
const values = {
  ADMIN_EMAIL: email,
  ADMIN_PASSWORD_HASH: `${salt.toString("hex")}:${hash.toString("hex")}`,
  ADMIN_SESSION_SECRET: randomBytes(48).toString("hex"),
};

const lines = existsSync(FILE) ? readFileSync(FILE, "utf8").split(/\r?\n/) : [];
const kept = lines.filter((l) => !Object.keys(values).some((k) => l.startsWith(`${k}=`)));
while (kept.length && kept[kept.length - 1] === "") kept.pop();
const out = [...kept, ...Object.entries(values).map(([k, v]) => `${k}=${v}`), ""].join("\n");
writeFileSync(FILE, out, "utf8");

console.log(`\nDone. Admin login saved to ${FILE} for ${email}.`);
console.log("Restart the dev server (stop it, then npm run dev) so it picks up the new settings.");
