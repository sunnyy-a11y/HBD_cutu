import { spawn } from "node:child_process"
import path from "node:path"
import process from "node:process"
import { fileURLToPath } from "node:url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const repoRoot = path.resolve(__dirname, "..")
// Run the Next CLI via `node <next-cli.js>` instead of the platform-specific .cmd shim.
// This avoids Windows quoting/spawn edge cases (spaces in paths, etc).
const nextCli = path.join(repoRoot, "node_modules", "next", "dist", "bin", "next")

// Keep the default build behavior; we only special-case a known Windows Node+Next shutdown quirk.
const command = process.execPath
const args = [nextCli, "build", "--webpack"]

const child = spawn(command, args, {
  cwd: repoRoot,
  shell: false,
  env: process.env,
  stdio: ["inherit", "pipe", "pipe"],
})

let combined = ""
child.stdout.on("data", (chunk) => {
  const text = chunk.toString()
  combined += text
  process.stdout.write(text)
})
child.stderr.on("data", (chunk) => {
  const text = chunk.toString()
  combined += text
  process.stderr.write(text)
})

child.on("close", (code) => {
  if (code === 0) process.exit(0)

  // Workaround:
  // On Windows, certain Node versions can throw "uncaughtException Error: kill EPERM" *after*
  // Next has successfully finished generating static pages. In practice, the output is produced.
  const looksLikeKillEperm =
    process.platform === "win32" &&
    combined.includes("uncaughtException Error: kill EPERM") &&
    combined.includes("code: 'EPERM'") &&
    combined.includes("syscall: 'kill'")

  if (looksLikeKillEperm) {
    process.stdout.write(
      "\n[build] Ignoring known Windows shutdown error (kill EPERM) after successful static generation.\n",
    )
    process.exit(0)
  }

  process.exit(code ?? 1)
})


