import { NextFunction, Request,Response } from "express"
import { isJWT } from "validator"
import jwt from "jsonwebtoken"

interface JwtPayload {
  id: string;
  email: string;
  role?: string;
}


export const authMiddleware  = async(req:Request,res:Response,next:NextFunction)=>{
    try{
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ success: false, message: "No token provided" });
        }

        let tokenCode:string = authHeader?.split(" ")[1] as string
        let decoded = jwt.verify(tokenCode,process.env.JWT_SECRET as string ) as JwtPayload
        console.log(decoded);
        (req as any).user = decoded;

        next();
    }
    catch(err){
        return res.status(403).json({ success: false, message: "Invalid or expired token" })
    }
}