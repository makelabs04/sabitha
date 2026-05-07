export default function StatusBar({
  language,
  theme
}) {

  const dark = theme === "dark"

  return (
    <footer
      className={`
        border-t px-8 py-4 flex justify-between text-sm
        ${dark
          ? "bg-[#0f172a] border-white/10 text-gray-300"
          : "bg-white border-gray-300 text-black"}
      `}
    >

      <div className="flex gap-8">

        <span className="text-green-400">
          ● Connected
        </span>

        <span>
          Language: {language}
        </span>

      </div>

      <span>
        Ready
      </span>

    </footer>
  )
}