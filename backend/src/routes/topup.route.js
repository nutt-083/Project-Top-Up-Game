import express from "express";
import { createTopUp } from "../controllers/topup.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
const router = express.Router();

router.post("/", authMiddleware, createTopUp);

export default router;
