import { Router } from "express";
import { userLogin, userRegister } from "../controllers/UserController.js";

const userRouter = Router()

userRouter.post("/signup",  userRegister)
userRouter.post("/login", userLogin)

export default userRouter

