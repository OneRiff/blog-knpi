import express from "express";
import { register, login, logout } from "../controllers/auth.controller.js";
import auth from "../middlewares/auth.middleware.js";

const authroutes = express.Router();

// Register admin
authroutes.post("/register", register);

// Login admin
authroutes.post("/login", login);

// Logout admin
authroutes.post("/logout", auth, logout);

export default authroutes;
