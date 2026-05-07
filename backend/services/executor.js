import { spawn } from "child_process"
import { writeFileSync, unlinkSync } from "fs"
import { tmpdir } from "os"
import { join } from "path"
import { randomUUID } from "crypto"

function runProcess(command, args, filepath, stdin, timeoutMs = 10000) {
  return new Promise((resolve) => {
    const proc = spawn(command, args, { timeout: timeoutMs })

    let stdout = ""
    let stderr = ""

    if (stdin) {
      proc.stdin.write(stdin)
      proc.stdin.end()
    }

    proc.stdout.on("data", (data) => {
      stdout += data.toString()
    })

    proc.stderr.on("data", (data) => {
      stderr += data.toString()
    })

    proc.on("close", () => {
      try { unlinkSync(filepath) } catch (_) {}
      resolve(stdout || stderr || "No Output")
    })

    proc.on("error", (err) => {
      try { unlinkSync(filepath) } catch (_) {}
      resolve(`Error: ${err.message}`)
    })
  })
}

export async function executeJavaScript(code, stdin = "") {
  const filepath = join(tmpdir(), `codeplay_${randomUUID()}.js`)
  writeFileSync(filepath, code, "utf-8")
  return runProcess("node", [filepath], filepath, stdin)
}

export async function executePHP(code, stdin = "") {
  const filepath = join(tmpdir(), `codeplay_${randomUUID()}.php`)
  writeFileSync(filepath, code, "utf-8")
  return runProcess("php", [filepath], filepath, stdin)
}
