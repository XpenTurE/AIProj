// import {GoogleGenAI} from '@google/genai';
// const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// const ai = new GoogleGenAI({apiKey:'AIzaSyDOIHk6tfilyKvLJA92GP7QpljehFeQfvk'});

// async function main() {
//   const response = await ai.models.generateContent({
//     model: 'gemini-2.0-flash-001',
//     contents: 'Why is the sky blue?',
//   });
//   console.log(response.text);
// }

// main();

import express, {Application, Request,Response } from "express"
import connectDB from "./db/db.js"
import dotenv from "dotenv";
import userRouter from "./routes/UserRoutes.js"
import storyGenerateRouter from "./routes/storyGenerateRoute.js";
import cors from "cors"
dotenv.config();
const PORT = process.env.PORT;

const app:Application = express()
app.use(cors({
  origin:["http://localhost:5173"]
}))
app.use(express.json())
app.use(userRouter)
app.use(storyGenerateRouter)
app.get("/",async(req:Request,res:Response)=>{
    res.send("Hello")
})


connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
});