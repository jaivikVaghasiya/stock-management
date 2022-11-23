import express from "express";
import {
  addProduct,
  getProduct,
  updateProduct,
  deleteProduct,
  updateStoke
} from "../controller/product.js";
import authenticateUser from "../middleware/authentication.js";

const router = express.Router();

router.post("/add", authenticateUser, addProduct);
router.get("/list", authenticateUser, getProduct);
router.delete("/delete/:id", authenticateUser, deleteProduct);
router.put("/updateProduct/:id", authenticateUser, updateProduct);
router.put("/updatestoke/:id", updateStoke);

export default router;
