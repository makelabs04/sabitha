import { useState, useEffect } from "react"

import Navbar from "../components/Navbar"
import Toolbar from "../components/Toolbar"
import CodeEditor from "../components/CodeEditor"
import OutputConsole from "../components/OutputConsole"
import StatusBar from "../components/StatusBar"
import LivePreview from "../components/LivePreview"
import ReactPreview from "../components/ReactPreview"

import { runCodeApi } from "../services/compilerApi"

const starterCodes = {
  javascript: `console.log("Hello JavaScript 🚀")`,

  php: `<?php\necho "Hello PHP 🚀";\n?>`,

  html: `<!DOCTYPE html>\n<html>\n<head>\n  <title>CodePlay Preview</title>\n  <style>\n    body { font-family: Arial; padding: 40px; background: #0f172a; color: white; }\n    h1 { color: #00adee; }\n    .card { background: #1e293b; padding: 20px; border-radius: 12px; margin-top: 20px; }\n  </style>\n</head>\n<body>\n  <h1>🚀 HTML Live Preview</h1>\n  <div class="card">HTML Preview Working Successfully</div>\n</body>\n</html>`,

  react: `export default function App() {\n  return (\n    <div style={{ padding: "40px", fontFamily: "Arial" }}>\n      <h1 style={{ color: "#00adee" }}>Hello React 🚀</h1>\n      <p>React Live Preview Working</p>\n      <button style={{ padding: "12px 20px", border: "none", borderRadius: "10px", background: "#00adee", color: "white", cursor: "pointer" }}>Click Me</button>\n    </div>\n  )\n}`
}

export default function Playground() {

  const [language, setLanguage] = useState("javascript")
  const [theme, setTheme] = useState("dark")
  const [code, setCode] = useState(starterCodes.javascript)
  const [output, setOutput] = useState("Click RUN to execute code...")
  const [stdin, setStdin] = useState("")
  const [runTriggered, setRunTriggered] = useState(false)
  const [showHelp, setShowHelp] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [fontSize, setFontSize] = useState(18)

  useEffect(() => {
    setCode(starterCodes[language])
    if (language === "html") {
      setOutput("HTML uses Live Preview.")
    } else if (language === "react") {
      setOutput("React Preview Active\n\n✔ JSX Rendering Enabled\n✔ Live Browser Preview Enabled\n✔ React Runtime Loaded")
    } else {
      setOutput("Click RUN to execute code...")
    }
  }, [language])

  const runCode = async () => {
    setRunTriggered(false)
    setTimeout(() => { setRunTriggered(true) }, 50)

    if (language === "html") { setOutput("HTML rendered in Live Preview."); return }
    if (language === "react") { setOutput("React Preview Active\n\n✔ JSX Rendering Enabled\n✔ Live Browser Preview Enabled\n✔ React Runtime Loaded"); return }

    setOutput("Running code...")
    try {
      const response = await runCodeApi(language, code, stdin)
      setOutput(response.output || "No Output")
    } catch (error) {
      setOutput("Backend connection error. Check Node.js server.")
    }
  }

  const saveCode = () => {
    localStorage.setItem("savedCode", code)
    localStorage.setItem("savedLanguage", language)
    localStorage.setItem("savedTheme", theme)
    alert("Project Saved Successfully")
  }

  const loadCode = () => {
    const savedCode = localStorage.getItem("savedCode")
    const savedLanguage = localStorage.getItem("savedLanguage")
    const savedTheme = localStorage.getItem("savedTheme")
    if (savedCode) setCode(savedCode)
    if (savedLanguage) setLanguage(savedLanguage)
    if (savedTheme) setTheme(savedTheme)
    alert("Project Loaded")
  }

  const dark = theme === "dark"

  return (
    <div className={`h-screen flex flex-col overflow-hidden ${dark ? "bg-[#020617] text-white" : "bg-[#f8fafc] text-black"}`}>
      <Navbar theme={theme} setShowHelp={setShowHelp} setShowSettings={setShowSettings} />
      <Toolbar language={language} setLanguage={setLanguage} theme={theme} setTheme={setTheme} runCode={runCode} saveCode={saveCode} loadCode={loadCode} />
      <div className="flex-1 grid grid-cols-2 gap-5 p-5 overflow-hidden">
        <div className="overflow-hidden rounded-3xl">
          <CodeEditor code={code} setCode={setCode} language={language === "react" ? "javascript" : language === "html" ? "html" : language} theme={dark ? "vs-dark" : "light"} fontSize={fontSize} />
        </div>
        {language === "html" ? (
          <LivePreview code={code} theme={theme} />
        ) : language === "react" ? (
          <div className="h-full grid grid-rows-2 gap-4 overflow-hidden">
            <div className="overflow-hidden rounded-3xl"><ReactPreview code={code} theme={theme} /></div>
            <OutputConsole output={output} theme={theme} stdin={stdin} setStdin={setStdin} runTriggered={runTriggered} />
          </div>
        ) : (
          <OutputConsole output={output} theme={theme} stdin={stdin} setStdin={setStdin} runTriggered={runTriggered} />
        )}
      </div>
      <StatusBar language={language} theme={theme} />
    </div>
  )
}
