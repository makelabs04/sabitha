export default function Toolbar({
  language,
  setLanguage,
  theme,
  setTheme,
  runCode,
  saveCode,
  loadCode
}) {
  const dark = theme === "dark"

  return (
    <div className={`grid grid-cols-5 gap-4 p-6 border-b ${dark ? "bg-[#020617] border-white/10" : "bg-[#f1f5f9] border-gray-300"}`}>

      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
        className={`rounded-2xl px-5 py-4 outline-none border ${dark ? "bg-[#0f172a] text-white border-white/10" : "bg-white text-black border-gray-300"}`}
      >
        <option value="javascript">JavaScript</option>
        <option value="php">PHP</option>
        <option value="html">HTML</option>
        <option value="react">React JS</option>
      </select>

      <select
        value={theme}
        onChange={(e) => setTheme(e.target.value)}
        className={`rounded-2xl px-5 py-4 outline-none border ${dark ? "bg-[#0f172a] text-white border-white/10" : "bg-white text-black border-gray-300"}`}
      >
        <option value="dark">Dark</option>
        <option value="light">Light</option>
      </select>

      <button
        onClick={saveCode}
        className={`rounded-2xl border font-semibold ${dark ? "bg-white/5 border-white/10 text-white" : "bg-white border-gray-300 text-black"}`}
      >
        Save
      </button>

      <button
        onClick={loadCode}
        className={`rounded-2xl border font-semibold ${dark ? "bg-white/5 border-white/10 text-white" : "bg-white border-gray-300 text-black"}`}
      >
        Load
      </button>

      <button
        onClick={runCode}
        className="rounded-2xl bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-bold"
      >
        ▶ Run Code
      </button>

    </div>
  )
}
