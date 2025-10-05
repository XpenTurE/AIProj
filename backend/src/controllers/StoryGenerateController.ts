import { v2 as cloudinary } from "cloudinary";
import {Request,Response } from "express";
import { fileURLToPath } from "url";
import { dirname } from "path";
import {GoogleGenAI} from '@google/genai';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({apiKey:'AIzaSyDOIHk6tfilyKvLJA92GP7QpljehFeQfvk'});
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

cloudinary.config({ 
        cloud_name: 'dgzjstzl5', 
        api_key: "145645622659585", 
        api_secret: "HpaTygiKwb7Ty9YBsjH5zllqrYY"
    })

export interface AuthRequest extends Request {
  user?: {
    id: string;
    email?: string;
    role?:string
  };
}

export const StoryGenerate = async (req:AuthRequest, res: Response): Promise<Response> => {
  try {
    const files = req.files as Express.Multer.File[];
    console.log("Uploaded files:", files);

    if (!files || files.length === 0) {
      return res.status(400).json({ message: "No files uploaded" });
    }

    const results: any[] = [];
    const parts:any[] = [{ text: "Create a story based on the following images:" }];
    for (const file of files) {
      console.log(file);
      let partObj = {
        inlineData:{
            "mimeType": file.mimetype,
            "data": file.buffer.toString("base64")
        }
      }
      parts.push(partObj)
      const result = await new Promise<any>((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { public_id: `${req.user?.id}_${Date.now()}` },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );
        stream.end(file.buffer);
      });

      results.push(result);
    } 
    
    console.log(parts)

    const response = await ai.models.generateContent({
    model: 'gemini-2.0-flash-001',
    contents: [{
      role: "user",
      parts
        }]
    });

    console.log(response.text);

    console.log(results);
    return res.status(200).json({ succeess:true, story: response.text });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ succeess:false, message: "Server Error", err });
  }
};








