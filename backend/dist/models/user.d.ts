import { UUID } from "crypto";
import { Document, Model } from "mongoose";
export interface IUser extends Document {
    _id: UUID;
    email: string;
    password: string;
    role: "user" | "admin";
    lastRequestDate: Date;
    requestLimit: number;
    dailyRequests: number;
}
declare const User: Model<IUser>;
export default User;
//# sourceMappingURL=user.d.ts.map