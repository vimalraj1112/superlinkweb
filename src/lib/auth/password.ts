import "server-only";
import { scrypt, timingSafeEqual } from "node:crypto";

/**
 * Checks a password against ADMIN_PASSWORD_HASH, stored as "saltHex:hashHex"
 * (scrypt, N=16384, r=8, p=1, 64-byte key), made by `npm run admin:setup`.
 * No "$" in the format, because .env files expand "$" as variables.
 */
export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const [saltHex, hashHex] = stored.split(":");
  if (!saltHex || !hashHex) return false;
  const expected = Buffer.from(hashHex, "hex");
  const actual = await new Promise<Buffer>((resolve, reject) =>
    scrypt(password, Buffer.from(saltHex, "hex"), expected.length, { N: 16384, r: 8, p: 1 }, (err, key) => (err ? reject(err) : resolve(key))),
  );
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}
