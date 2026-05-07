
import Editor from "@monaco-editor/react"

export default function CodeEditor({
  code,
  setCode,
  language,
  theme,
  fontSize
}) {
  return (
    <div className="h-full rounded-3xl overflow-hidden border border-white/10">
      <Editor
        height="100%"
        language={language}
        theme={theme}
        value={code}
        onChange={(value) => setCode(value || "")}
        options={{
          fontSize: Number(fontSize),
          minimap: { enabled: true },
          automaticLayout: true,
          fontFamily: "monospace",
          wordWrap: "on"
        }}
      />
    </div>
  )
}