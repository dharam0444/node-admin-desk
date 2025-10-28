import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/userModel.js";

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });
};

// @desc    Register a new user
export const registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const userExists = await User.findOne({ email });
    if (userExists)
      return res.status(400).json({ message: "User already exists" });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({ name, email, password: hashedPassword });

    res.status(201).json({
      settings: {
        status: 1,
        message: "User sign up successfully",
      },
      data: {
        name: user.name,
        email: user.email,
        token: generateToken(user._id),
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Login user
export const loginUser = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (user && (await bcrypt.compare(password, user.password))) {
      res.json({
        settings: {
          status: 1,
          message: "User login successfully",
        },
        data: {
          _id: user.id,
          name: user.name,
          email: user.email,
          token: generateToken(user._id),
        },
      });
    } else {
      res.status(401).json({ message: "Invalid credentials" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Get all users
export const getUsers = async (req, res) => {
  try {
    const users = await User.find();
    if (!users) return res.status(404).json({ message: "Users not found" });
    const updatedUsers = users.map((user) => {
      return {
        id: user._id,
        name: user.name,
        email: user.email,
        role: "admin"
      };
    });
    res.json({
      settings: {
        status: 1,
        message: "Users fetched successfully",
      },
      data: updatedUsers,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Get single user by ID
export const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({
      settings: {
        status: 1,
        message: "User fetched successfully",
      },
      data: user,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Update user by ID
export const updateUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.name = name || user.name;
    user.email = email || user.email;
    user.password = password || user.password;

    const updatedUser = await user.save();
    res.json({
      settings: {
        status: 1,
        message: "User updated successfully",
      },
      data: updatedUser,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
  
// ✅ Delete user by ID
export const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    await user.deleteOne();
    res.json({
      settings: {
        status: 1,
        message: "User deleted successfully",
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
