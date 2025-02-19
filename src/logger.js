import fs from "fs";
const logStream = fs.createWriteStream("logs/out.log", { flags: "a" });

export function logInfo(message) {
  console.log(message);
  logStream.write(`[INFO] ${new Date().toISOString()} ${message}\n`);
}

export function logError(message) {
  console.error(message);
  logStream.write(`[ERROR] ${new Date().toISOString()} ${message}\n`);
}