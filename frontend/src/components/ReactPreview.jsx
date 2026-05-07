
import { useEffect, useRef } from "react"
import * as Babel from "@babel/standalone"

export default function ReactPreview({ code, theme }) {
  const iframeRef = useRef(null)

  useEffect(() => {
    const iframe = iframeRef.current
    if (!iframe) return

    const doc = iframe.contentDocument

    try {
      let cleanCode = code

      // convert export default function App() to normal function App()
      cleanCode = cleanCode.replace(
        /export\s+default\s+function\s+App\s*\(/,
        "function App("
      )

      // convert export default App to App
      cleanCode = cleanCode.replace(
        /export\s+default\s+App\s*;?/,
        ""
      )

      const compiledCode = Babel.transform(cleanCode, {
        presets: ["react"]
      }).code

      const html = `
<!DOCTYPE html>
<html>
<head>
  <style>
    body {
  margin: 0;
  padding: 20px;
  font-family: Arial;
  background: ${theme === "dark" ? "#020617" : "#ffffff"};
  color: ${theme === "dark" ? "white" : "black"};
  overflow: hidden;
  height: 100vh;
  box-sizing: border-box;
}
    button {
      cursor: pointer;
    }
  </style>

  <script crossorigin src="https://unpkg.com/react@18/umd/react.development.js"></script>
  <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
</head>

<body>
  <div id="root"></div>

  <script>
    try {
      ${compiledCode}

      const root = ReactDOM.createRoot(document.getElementById("root"));
      root.render(React.createElement(App));
    } catch (error) {
      document.body.innerHTML =
        '<div style="color:red;padding:20px;font-family:Arial;">' +
        '<h2>React Runtime Error</h2><pre>' +
        error.message +
        '</pre></div>';
    }
  </script>
</body>
</html>
`

      doc.open()
      doc.write(html)
      doc.close()
    } catch (error) {
      doc.open()
      doc.write(`
        <div style="color:red;padding:20px;font-family:Arial;">
          <h2>React Compile Error</h2>
          <pre>${error.message}</pre>
        </div>
      `)
      doc.close()
    }
  }, [code, theme])

  return (
    <div className="h-full overflow-auto rounded-3xl border border-white/10 bg-white">
      <iframe
        ref={iframeRef}
        title="React Preview"
        className="w-full h-full border-none overflow-auto"
        />
    </div>
  )
}