import { Request, Response } from "express";
import User from "../models/user.js";
import validator, { isJWT } from "validator";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"

export const userRegister = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { email, password } = req.body;
    console.log("userrgister hit")
    if (!email || !password || !validator.isEmail(email)) {
      return res.status(400).json({ success: false, message: "Invalid email or missing password" });
    }

    if (!validator.isStrongPassword(password, { minLength: 8, minNumbers: 1, minSymbols: 1 })) {
      return res.status(400).json({ success: false, message: "Password too weak" });
    }

    const user = await User.findOne({ email });
    if (user) {
      return res.status(409).json({ success: false, message: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({ email, password: hashedPassword });

    const { password: _, ...userData } = newUser.toObject();
    console.log("User Registered",newUser)
    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: userData
    });

  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const userLogin = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { email, password } = req.body;

    if (!email || !password || !validator.isEmail(email)) {
      return res.status(400).json({ success: false, message: "Invalid or missing details" });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ success: false, message: "Account with this email does not exist" });
    }

    const match: boolean = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET as string,
      { expiresIn: "1h" }
    );

    console.log("Login Successfull")

    return res.status(200).json({
      success: true,
      message: "Login successful",
      token
    });

  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Server Error" });
  }
};
