import express from "express"
import{login,logout,register,updatedProfile}from"../controllers/user.controller.js"
import isAuthenticated from "../middleware/isAuthenticated.js";
import { singleUpload } from "../middleware/multer.js";

const router =express.Router();

router.route("/register").post(singleUpload, register);
router.route("/login").post(login);
router.route("/logout").post(logout);
router.route("/profile/update").post( isAuthenticated, updatedProfile);

export default router