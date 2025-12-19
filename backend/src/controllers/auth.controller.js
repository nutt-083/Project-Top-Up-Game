import prisma from "../prismaClient.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export async function register(req, res, next) {
    try {
        const { email, phone, username, password } = req.body;
        const hashed = await bcrypt.hash(password, 10);
        const user = await prisma.user.create({
            data: { email, phone, username, password: hashed }
        });
        res.status(201).json({ user: { id: user.id, username: user.username, email: user.email, phone: user.phone } });
    } catch (err) {
        // handle unique constraint error from prisma
        if (err.code === "P2002") return res.status(400).json({ message: "มีข้อมูลซ้ำ (email/phone/username)" });
        next(err);
    }
}

export async function login(req, res, next) {
    try {
        const { identity, password } = req.body; // identity = email or phone
        const user = await prisma.user.findFirst({
            where: { OR: [{ email: identity }, { phone: identity }, { username: identity }] }
        });
        if (!user) return res.status(401).json({ message: "ไม่พบบัญชี" });
        const match = await bcrypt.compare(password, user.password);
        if (!match) return res.status(401).json({ message: "รหัสผ่านไม่ถูกต้อง" });

        const token = jwt.sign(
            { id: user.id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN || "7d" });
        res.json({ token, user: { id: user.id, username: user.username, email: user.email, phone: user.phone, role: user.role } });
    } catch (err) {
        next(err);
    }
}

export async function updateProfile(req, res, next) {
    try {
        const userId = req.user.id;
        const { username, phone } = req.body;

        // Validation: Check uniqueness if changing
        const checkOr = [];
        if (username) checkOr.push({ username });
        if (phone) checkOr.push({ phone });

        if (checkOr.length > 0) {
            const existing = await prisma.user.findFirst({
                where: {
                    AND: [
                        { id: { not: userId } },
                        { OR: checkOr }
                    ]
                }
            });
            if (existing) {
                return res.status(400).json({ message: "ชื่อผู้ใช้งานหรือเบอร์โทรศัพท์นี้ถูกใช้งานแล้ว" });
            }
        }

        const updatedUser = await prisma.user.update({
            where: { id: userId },
            data: {
                ...(username && { username }),
                ...(phone && { phone })
            }
        });

        res.json({ message: "อัปเดตข้อมูลสำเร็จ", user: { id: updatedUser.id, username: updatedUser.username, email: updatedUser.email, phone: updatedUser.phone, role: updatedUser.role } });
    } catch (err) {
        next(err);
    }
}
