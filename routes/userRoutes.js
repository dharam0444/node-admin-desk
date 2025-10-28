import express from "express";
import { registerUser, loginUser, getUsers, getUserById, updateUser, deleteUser } from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/signup", registerUser);
router.post("/login", loginUser);
router.get("/", getUsers); // Read all
router.get("/:id", getUserById); // Read one
router.put("/:id", updateUser); // Update
router.delete("/:id", deleteUser); // Delete

// Example protected route
router.get("/profile", protect, (req, res) => {
  res.json(req.user);
});

export default router;
