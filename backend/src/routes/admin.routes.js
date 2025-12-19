import express from "express";
import { getUsers, getStats, createUser, deleteUser } from "../controllers/admin.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import adminMiddleware from "../middlewares/admin.middleware.js";

const router = express.Router();

// Protect all admin routes
router.use(authMiddleware, adminMiddleware);

router.get("/users", getUsers);
router.get("/stats", getStats);
router.post("/users", createUser);
router.delete("/users/:id", deleteUser);

export default router;
