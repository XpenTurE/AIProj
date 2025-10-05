import { Router } from "express";
import { userRegister } from "../controllers/UserController.js";
const userRouter = Router();
userRouter.post("/signup", userRegister);
export default userRouter;
//# sourceMappingURL=UserRoutes.js.map