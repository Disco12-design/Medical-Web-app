import bcrypt from "bcrypt"
import User from "../models/user.js";
import jwt from 'jsonwebtoken';

//controller for auth

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log({ email, password });

    // Check if the user exists in the database
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Compare the provided password with the hashed password in the database
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // Generate a JWT token
    const token = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.JWT_SECRET, // Ensure you have a JWT_SECRET in your .env file
      { expiresIn: "1h" } // Set token expiration time
    );

    // Return success response with the token and user details
    return res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,   
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Error occurred while logging in", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if the user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Hash the password
    const saltRounds = 10; // Adjust salt rounds for hashing
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create a new user
    const newUser = new User({
      name,
      email,
      password: hashedPassword,
    });

    // Save the user to the database
    await newUser.save();

    return res.status(201).json({
      message: "User registered successfully",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
      },
    });
  } catch (error) {
    console.error("Error occurred during registration", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export { login, register };
