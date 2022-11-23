import express from "express";
import {
  addCategory,
  getCategory,
  updateCategory,
  deleteCategory,
} from "../controller/category.js";
import authenticateUser from "../middleware/authentication.js";
const router = express.Router();

router.post("/add", authenticateUser, addCategory);
router.get("/list", authenticateUser, getCategory);
router.put("/update/:id", authenticateUser, updateCategory);
router.delete("/delete/:id", authenticateUser, deleteCategory);

export default router;
