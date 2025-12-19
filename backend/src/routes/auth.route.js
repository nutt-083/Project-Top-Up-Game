import express from "express";
const router = express.Router();
import authMiddleware from "../middlewares/auth.middleware.js";
import { register, login, updateProfile } from "../controllers/auth.controller.js";
import { z } from "zod";
import { zodMiddleware } from "../middlewares/zod.middleware.js";

const registerSchema = z.object({
    body: z.object({
        email: z.preprocess((v) => (v === "" ? undefined : v), z.string().email().optional()),
        phone: z.preprocess((v) => (v === "" ? undefined : v), z.string().optional()),
        username: z.string().min(3),
        password: z.string().min(6)
    }).refine(data => data.email || data.phone, { message: "ต้องใส่ email หรือ phone" })
});

const loginSchema = z.object({
    body: z.object({
        identity: z.string().min(1),
        password: z.string().min(6)
    })
});

const updateSchema = z.object({
    body: z.object({
        username: z.preprocess((v) => (v === "" ? undefined : v), z.string().min(3).optional()),
        phone: z.preprocess((v) => (v === "" ? undefined : v), z.string().optional())
    })
});

router.post("/register", zodMiddleware(registerSchema), register);
router.post("/login", zodMiddleware(loginSchema), login);
router.put("/update", authMiddleware, zodMiddleware(updateSchema), updateProfile);

export default router;
