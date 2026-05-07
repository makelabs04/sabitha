import axios from "axios"

// In production (Hostinger), frontend and backend are on the same server
// In development, proxy or use localhost:8000
const API = axios.create({
  baseURL: import.meta.env.DEV ? "http://127.0.0.1:8000" : ""
})

export const runCodeApi = async (language, code, stdin) => {
  const response = await API.post("/run", { language, code, stdin })
  return response.data
}
