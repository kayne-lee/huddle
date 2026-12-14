import { spawn } from "node:child_process";

const children = [
  spawn("npm", ["run", "dev:next"], { stdio: "inherit" }),
  spawn("npm", ["run", "worker"], { stdio: "inherit" }),
];

let stopping = false;

function stop(code) {
  if (stopping) return;
  stopping = true;
  for (const child of children) child.kill("SIGTERM");
  process.exit(code);
}

process.on("SIGINT", () => stop(0));
process.on("SIGTERM", () => stop(0));
for (const child of children) child.on("exit", (code) => stop(code ?? 0));
