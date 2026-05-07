export default function LivePreview({ code, theme }) {
  const dark = theme === "dark"

  return (
    <div
      className={`h-full border rounded-3xl overflow-hidden flex flex-col ${
        dark ? "bg-[#0f172a] border-white/10" : "bg-white border-gray-300"
      }`}
    >
      <div
        className={`px-5 py-4 border-b font-semibold ${
          dark ? "border-white/10 text-white" : "border-gray-300 text-black"
        }`}
      >
        Live Preview
      </div>

      <iframe
        title="Live Preview"
        srcDoc={code}
        className="flex-1 w-full bg-white"
        sandbox="allow-scripts"
      />
    </div>
  )
}