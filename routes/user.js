import express from "express";
import {
  getUser,
  createUser,
  loginUser,
  deleteUser,
  updateUser,
} from "../controller/user.js";
import authenticateUser from "../middleware/authentication.js";

const router = express.Router();

router.get("/list", authenticateUser, getUser);
router.post("/signup", createUser);
router.post("/login", loginUser);
router.delete("/delete/:id", authenticateUser, deleteUser);
router.put("/update/:id", authenticateUser, updateUser);

export default router;
