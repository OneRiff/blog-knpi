import express from "express";
import auth from "../middlewares/auth.middleware.js";
import upload from "../middlewares/upload.middleware.js";
import {
  getAll,
  getById,
  create,
  update,
  remove
} from "../controllers/article.controller.js";

const router = express.Router();

// PUBLIC
router.get("/", getAll);
router.get("/:id", getById);

// PROTECTED
router.post("/",auth, upload.single("image"), create);
router.put("/:id",auth,upload.single("image"), update);
router.delete("/:id",auth,remove);


export default router;
