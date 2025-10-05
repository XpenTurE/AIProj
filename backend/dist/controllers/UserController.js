import User from "../models/user.js";
import validator from "validator";
import bcrypt from "bcrypt";
export const userRegister = async (req, res) => {
    try {
        const { email, password } = req.body;
        console.log("hit");
        if (!email || !password || !validator.isEmail(email)) {
            return res.status(400).json({ message: "Invalid Email" });
        }
        console.log("1");
        const user = await User.findOne({ email });
        if (user) {
            return res.status(409).json({ message: "Email Already Registered!" });
        }
        console.log("2");
        let newUser;
        bcrypt.hash(password, 20, async (err, hash) => {
            newUser = await User.create({ email, password: hash });
        });
        console.log("3");
        return res.status(201).json({ message: newUser });
    }
    catch (err) {
        console.error(err);
        return res.status(500).json({ message: "Server Error" });
    }
};
//# sourceMappingURL=UserController.js.map