import jwt from "jsonwebtoken"
import User from "../models/User.js"

export const protect = async (req, res, next) => {
  let token

  console.log("Auth middleware - Headers:", req.headers)
  console.log("Auth middleware - JWT_SECRET:", process.env.JWT_SECRET)

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1]
      console.log("Auth middleware - Token extracted:", token)

      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET
      )
      console.log("Auth middleware - Token decoded:", decoded)

      req.user = await User.findById(decoded.id).select("_id name email role profileImage")
      console.log("Auth middleware - User found:", req.user)

      next()
    } catch (error) {
      console.error("Auth middleware - Error:", error)
      res.status(401).json({ message: "Not authorized, token failed" })
      return
    }
  }

  if (!token) {
    console.log("Auth middleware - No token found")
    res.status(401).json({ message: "Not authorized, no token" })
    return
  }
}

export const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next()
  } else {
    res.status(403)
    throw new Error("Not authorized as admin")
  }
}
