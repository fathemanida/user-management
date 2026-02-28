import bcrypt from "bcryptjs"
import User from "../models/User.js"

export const getUsers = async (req, res) => {
  const search = req.query.search

  const keyword = search
    ? { name: { $regex: search, $options: "i" } }
    : {}

  const users = await User.find({ ...keyword }).select("-password")

  res.json(users)
}

export const createUser = async (req, res) => {
  const { name, email, password, role } = req.body

  const userExists = await User.findOne({ email })
  if (userExists) {
    return res.status(400).json({ message: "User already exists" })
  }

  const hashedPassword = await bcrypt.hash(password, 10)

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    role
  })

  res.status(201).json(user)
}

export const updateUser = async (req, res) => {
  const user = await User.findById(req.params.id)

  if (!user) {
    return res.status(404).json({ message: "User not found" })
  }

  user.name = req.body.name || user.name
  user.email = req.body.email || user.email
  user.role = req.body.role || user.role

  await user.save()

  res.json(user)
}

export const deleteUser = async (req, res) => {
  const user = await User.findById(req.params.id)

  if (!user) {
    return res.status(404).json({ message: "User not found" })
  }

  await user.deleteOne()

  res.json({ message: "User removed" })
}

export const getUserProfile = async (req, res) => {
  res.json(req.user)
}

export const updateUserProfile = async (req, res) => {
  const user = await User.findById(req.user._id)

  if (!user) {
    return res.status(404).json({ message: "User not found" })
  }

  user.name = req.body.name || user.name
  user.email = req.body.email || user.email

  if (req.file) {
    user.profileImage = `uploads/${req.file.filename}`
  }

  await user.save()

  res.json(user)
}
