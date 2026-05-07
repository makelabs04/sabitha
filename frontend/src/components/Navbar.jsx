export default function Navbar({
  theme,
  setShowHelp,
  setShowSettings
}) {

  const dark = theme === "dark"

  return (
    <header
      className={`
        border-b
        ${dark
          ? "bg-[#0f172a] border-white/10 text-white"
          : "bg-white border-gray-300 text-black"}
      `}
    >

      <div className="flex items-center justify-between px-8 py-5">

        <div className="flex items-center gap-4">

          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-2xl font-bold text-white">
            {"</>"}
          </div>

          <div>

            <h1 className="text-3xl font-bold">
              CodePlay
            </h1>

            <p
              className={
                dark
                  ? "text-gray-400"
                  : "text-gray-600"
              }
            >
              Real-Time Code Playground
            </p>

          </div>

        </div>

        <div className="flex gap-4">

          <button
            onClick={() => setShowHelp(true)}
            className={`
              px-5 py-2 rounded-xl border transition-all
              ${dark
                ? "bg-white/5 border-white/10 text-white hover:bg-white/10"
                : "bg-gray-100 border-gray-300 text-black hover:bg-gray-200"}
            `}
          >
            Help
          </button>

          <button
            onClick={() => setShowSettings(true)}
            className={`
              px-5 py-2 rounded-xl border transition-all
              ${dark
                ? "bg-white/5 border-white/10 text-white hover:bg-white/10"
                : "bg-gray-100 border-gray-300 text-black hover:bg-gray-200"}
            `}
          >
            Settings
          </button>

        </div>

      </div>

    </header>
  )
}