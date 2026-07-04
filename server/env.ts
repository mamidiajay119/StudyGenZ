import fs from "fs";
import path from "path";
import dotenv from "dotenv";

const root = path.resolve(import.meta.dirname, "..");
const localEnvPath = path.resolve(root, ".env.local");
const defaultEnvPath = path.resolve(root, ".env");

if (fs.existsSync(localEnvPath)) {
  dotenv.config({ path: localEnvPath });
} else if (fs.existsSync(defaultEnvPath)) {
  dotenv.config({ path: defaultEnvPath });
} else {
  dotenv.config();
}

export {};