import { z } from "zod";

export const loginSchema = z.object({
    identity: z.string().min(1, "ต้องระบุ email หรือ phone"),
    password: z.string().min(6, "รหัสผ่านอย่างน้อย 6 ตัว")
});

export const registerSchema = z.object({
    identity: z.string().min(1, "กรุณากรอกอีเมลหรือเบอร์โทรศัพท์"),
    username: z.string().min(3, "ชื่อผู้ใช้ต้องมีอย่างน้อย 3 ตัวอักษร"),
    password: z.string().min(6, "รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร"),
    confirmPassword: z.string()
}).refine(data => data.password === data.confirmPassword, {
    message: "รหัสผ่านไม่ตรงกัน",
    path: ["confirmPassword"]
});
