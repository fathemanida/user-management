import express from "express"

import {
  getUsers,
  createUser,
  updateUser,
  deleteUser
} from "../controllers/userController.js"
import { protect, adminOnly } from "../middlewares/authMiddleware.js"
import upload from "../middlewares/uploadMiddleware.js"
import { getUserProfile, updateUserProfile } from "../controllers/userController.js"



const router = express.Router()
router.get("/profile", protect, getUserProfile)

router.put(
  "/profile",
  protect,
  upload.single("profileImage"),
  updateUserProfile
)


router.get("/", protect, adminOnly, getUsers)
router.post("/", protect, adminOnly, createUser)
router.put("/:id", protect, adminOnly, updateUser)
router.delete("/:id", protect, adminOnly, deleteUser)

export default router
