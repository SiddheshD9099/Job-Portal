import { User } from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
    try {
        const { fullname, email, phoneNumber, password, role } = req.body;

        if (!fullname || !email || !phoneNumber || !password || !role) {
            return res.status(400).json({
                message: "Something is missing",
                success: false,
            });
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: "User already exists with this email",
                success: false,
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({
            fullname,
            email,
            phoneNumber,
            password: hashedPassword,
            role,
        });

        return res.status(200).json({
            message: "Account created successfully",
            success: true
        });

    } catch (error) {
        console.log(error);  
    }
};

export const login = async (req, res) => {
    try {
        const { email, password, role } = req.body;

        if (!email || !password || !role) {
            return res.status(400).json({
                message: "Something is missing",
                success: false,
            });
        }

        let user = await User.findOne({ email });

        if (!user) {
            return res.status(400).json({
                message: "Incorrect password or email",
                success: false
            });
        }

        const isPasswordMatch = await bcrypt.compare(password, user.password);

        if (!isPasswordMatch) {
            return res.status(400).json({
                message: "Incorrect password or email",
                success: false
            });
        }

        if (role !== user.role) {
            return res.status(400).json({
                message: "Account does not exist with current role",
                success: false
            });
        }

        const tokenData = {
            userId: user._id
        };

        const token = jwt.sign(   // ✅ fixed name
            tokenData,
            process.env.SECRET_KEY,
            { expiresIn: '1d' }
        );

        user = {
            _id: user._id,   // ✅ fixed
            fullname: user.fullname,
            email: user.email,
            phoneNumber: user.phoneNumber,
            role: user.role,
            profile: user.profile,
        };

        return res.status(200)
            .cookie("token", token, {   // ✅ fixed
                maxAge: 1 * 24 * 60 * 60 * 1000,
                httpOnly: true,
                sameSite: 'strict'
            })
            .json({
                message: `Welcome back ${user.fullname}`,   // ✅ fixed spelling
                user,
                success: true
            });

    } catch (error) {
        console.log(error);   // ✅ fixed
    }
};

export const logout = async (req, res) => {
    try {
        return res
            .status(200)
            .cookie("token", "", { maxAge: 0 })
            .json({
                message: "Logged out successfully",
                success: true,
            });
    } catch (error) {
        console.log(error);
    }
};

export const updatedProfile = async (req, res) => {
    try {
        const { fullname, email, phoneNumber, bio, skills } = req.body;
        const file = req.file;

       let SkillArray;
        if(skills){
        const SkillArray = skills.split(",");
        }
        const userId = req.id;

        let user = await User.findById(userId);

        if (!user) {
            return res.status(400).json({
                message: "user not found",
                success: false
            });
        }

        if(fullname)user.fullname = fullname;
        if(email)user.email = email;
        if(phoneNumber)user.phoneNumber = phoneNumber;
        if(bio)user.profile.bio = bio;
        if(skills)user.profile.skills = SkillArray;

        await user.save();

         user = {
            _id: user._id,   // ✅ fixed
            fullname: user.fullname,
            email: user.email,
            phoneNumber: user.phoneNumber,
            role: user.role,
            profile: user.profile,
        };


        return res.status(200).json({   
            message: "Profile updated successfully",
            success: true,
            user
        });

    } catch (error) {
        console.log(error);
    }
};
