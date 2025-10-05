import { Router } from "express";
import { StoryGenerate } from "../controllers/StoryGenerateController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { uploadImages } from "../middlewares/multer.js";

const storyGenerateRouter = Router()

storyGenerateRouter.post("/story-generate", authMiddleware,uploadImages.array("images",4) , StoryGenerate)

export default storyGenerateRouter

