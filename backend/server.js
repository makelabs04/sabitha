import { fileURLToPath } from "url"
import { dirname, join } from "path"
import express from "express"
import cors from "cors"
import { runCode } from "./routes/compiler.js"

const __dirname = dirname(fileURLToPath(import.meta.url))
const app = express()
const PORT = process.env.PORT || 8000

app.use(cors())
app.use(express.json())

// Serve React/Vite frontend build (dist folder)
app.use(express.static(join(__dirname, "dist")))

app.post("/run", runCode)

// All other routes → serve React app
app.get("*", (req, res) => {
  res.sendFile(join(__dirname, "dist", "index.html"))
})

app.listen(PORT, () => {
  console.log(`CodePlay running at http://localhost:${PORT}`)
})
