import express from "express";
import auth from "../middlewares/auth.middleware.js";
import {
  getAll,
  getById,
  create,
  update,
  remove
} from "../controllers/category.controller.js";

const categoryRoutes = express.Router();

// Get all categories (public)
categoryRoutes.get("/", getAll);
categoryRoutes.get("/:id" ,getById);

// Create, update, delete (protected)
categoryRoutes.post("/",auth,create);
categoryRoutes.put("/:id",auth,update);
categoryRoutes.delete("/:id",auth,remove);

export default categoryRoutes;
