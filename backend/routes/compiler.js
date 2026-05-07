import {
  executeJavaScript,
  executePHP
} from "../services/executor.js"

export async function runCode(req, res) {
  const { language, code, stdin = "" } = req.body

  let output

  if (language === "javascript") {
    output = await executeJavaScript(code, stdin)

  } else if (language === "php") {
    output = await executePHP(code, stdin)

  } else if (language === "html") {
    output = "HTML runs in frontend live preview."

  } else if (language === "react") {
    output = "React runs in frontend live preview."

  } else {
    output = `Language "${language}" is not supported.`
  }

  res.json({ output })
}
