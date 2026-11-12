import { hash, verify } from "@node-rs/argon2";
import { PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH } from "./config.ts";

// Argon2id with the library defaults (the default algorithm is Argon2id).
export function hashPassword(password: string): Promise<string> {
  return hash(password);
}

export function verifyPassword(
  passwordHash: string,
  password: string,
): Promise<boolean> {
  return verify(passwordHash, password);
}

// Returns an error message, or null when the password is acceptable.
export function checkPasswordRule(password: string): string | null {
  if (password.length < PASSWORD_MIN_LENGTH) {
    return `Use at least ${String(PASSWORD_MIN_LENGTH)} characters.`;
  }
  if (password.length > PASSWORD_MAX_LENGTH) {
    return `Use at most ${String(PASSWORD_MAX_LENGTH)} characters.`;
  }
  return null;
}

// Hash of a fixed password, computed once on first use. Used only to spend the
// same time as a real check when the email is unknown.
let dummyHash: Promise<string> | undefined;

// Always returns false.
export async function verifyDummy(): Promise<boolean> {
  dummyHash ??= hash("dummy-password-for-timing");
  await verify(await dummyHash, "wrong-password-for-timing");
  return false;
}
