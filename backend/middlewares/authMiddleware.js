import jwt from "jsonwebtoken"
import User from "../models/User.js"

export const protect = async (req, res, next) => {
  let token


  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1]

      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET
      )

      req.user = await User.findById(decoded.id).select("_id name email role profileImage")

      next()
    } catch (error) {
      res.status(401).json({ message: "Not authorized, token failed" })
      return
    }
  }

  if (!token) {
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
