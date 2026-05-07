

import { useEffect, useRef } from "react"

export default function OutputConsole({
  output,
  theme,
  stdin,
  setStdin,
  runTriggered
}) {

  const dark = theme === "dark"

  const inputRef = useRef(null)

  useEffect(() => {

    if (
      runTriggered &&
      inputRef.current
    ) {

      inputRef.current.focus()
    }

  }, [runTriggered])

  return (

    <div
      className={`
        h-full
        border
        rounded-3xl
        flex
        flex-col
        overflow-hidden

        ${
          dark
            ? "bg-[#0f172a] border-white/10"
            : "bg-white border-gray-300"
        }
      `}
    >

      <div
        className={`
          px-5
          py-4
          border-b
          font-semibold

          ${
            dark
              ? "border-white/10 text-white"
              : "border-gray-300 text-black"
          }
        `}
      >
        Output Console
      </div>

      <div
        className={`
          p-4
          border-b

          ${
            dark
              ? "border-white/10 bg-[#020617]"
              : "border-gray-300 bg-gray-50"
          }
        `}
      >

        <label
          className={`
            block
            mb-2
            text-sm
            font-semibold

            ${
              dark
                ? "text-gray-300"
                : "text-gray-700"
            }
          `}
        >
          Program Input / STDIN
        </label>

        <textarea
          ref={inputRef}
          value={stdin}
          onChange={(e) =>
            setStdin(e.target.value)
          }
          spellCheck={false}
          placeholder={`Type program input here...`}
          className={`
            w-full
            h-24
            rounded-xl
            p-4
            outline-none
            resize-none
            font-mono
            text-sm
            border
            transition-all
            duration-300

            ${
              dark
                ? `
                  bg-[#0f172a]
                  text-white
                  border-cyan-500/30
                  focus:border-cyan-400
                  focus:ring-2
                  focus:ring-cyan-500/40
                  caret-cyan-400
                `
                : `
                  bg-white
                  text-black
                  border-gray-300
                  focus:border-blue-500
                  focus:ring-2
                  focus:ring-blue-300
                  caret-blue-500
                `
            }
          `}
        />

      </div>

      <div
        className={`
          flex-1
          p-5
          whitespace-pre-wrap
          overflow-auto
          font-mono

          ${
            dark
              ? "text-green-400 bg-[#020617]"
              : "text-green-700 bg-[#f8fafc]"
          }
        `}
      >
        {output}
      </div>

    </div>
  )
}