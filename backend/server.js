import express from "express"
import dotenv from "dotenv"
import connectDB from "./config/db.js"
import authRoutes from './routes/authRoutes.js'
import userRoutes from './routes/userRoutes.js'
import { protect, adminOnly } from "./middlewares/authMiddleware.js"
import adminRoutes from "./routes/adminRoutes.js"
import path from "path"
import cors from "cors"
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

dotenv.config()




const app = express()
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}))
connectDB()
app.use("/uploads", express.static(path.join(__dirname, "/uploads")))

app.use(express.json())
app.use("/auth", authRoutes)
app.use("/users", userRoutes)
app.use("/admin", adminRoutes)
app.get("/", (req, res) => {
  res.send("Server running 🚀")
})
app.get("/profile", protect, (req, res) => {
  res.json(req.user)
})

app.listen(5000, () => {
  console.log("Server running on port 5000")
})
