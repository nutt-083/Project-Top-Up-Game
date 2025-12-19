import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "../validations/authSchemas";
import { toast } from "react-toastify";
import axios from "../api/axiosInstance";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import { Mail, Phone, Lock, User } from "lucide-react";

export default function RegisterPage() {
    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(registerSchema)
    });
    const navigate = useNavigate();

    async function onSubmit(data) {
        try {
            const payload = {
                username: data.username,
                password: data.password
            };

            if (data.identity.includes("@")) {
                payload.email = data.identity;
            } else {
                payload.phone = data.identity;
            }

            await axios.post("/auth/register", payload);
            toast.success("สมัครสมาชิกสำเร็จ");
            navigate("/login");
        } catch (e) {
            toast.error(e?.response?.data?.message || "เกิดข้อผิดพลาด");
        }
    }

    return (
        <div className="min-h-screen bg-[#18181b] flex flex-col">
            <Header />

            <div className="flex-1 flex items-center justify-center py-12 px-4">
                <div className="w-full max-w-lg bg-white rounded-lg shadow-xl overflow-hidden">
                    <div className="p-8">
                        <h2 className="text-2xl font-bold text-center text-gray-800 mb-8">สมัครสมาชิก</h2>

                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

                            {/* Username Field */}
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">ชื่อผู้ใช้:</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <User className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        {...register("username")}
                                        placeholder="ชื่อผู้ใช้"
                                        className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md leading-5 bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] sm:text-sm"
                                    />
                                </div>
                                {errors.username && <p className="text-red-500 text-xs">{errors.username.message}</p>}
                            </div>

                            {/* Identity Field */}
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">อีเมล / เบอร์โทรศัพท์:</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Mail className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        {...register("identity")}
                                        placeholder="อีเมล หรือ เบอร์โทรศัพท์"
                                        className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md leading-5 bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] sm:text-sm"
                                    />
                                </div>
                                {errors.identity && <p className="text-red-500 text-xs">{errors.identity.message}</p>}
                            </div>

                            {/* Password Field */}
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">รหัสผ่าน:</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Lock className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        {...register("password")}
                                        type="password"
                                        placeholder="รหัสผ่าน"
                                        className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md leading-5 bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] sm:text-sm"
                                    />
                                </div>
                                {errors.password && <p className="text-red-500 text-xs">{errors.password.message}</p>}
                            </div>

                            {/* Confirm Password Field */}
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">ยืนยันรหัสผ่าน:</label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Lock className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input
                                        {...register("confirmPassword")}
                                        type="password"
                                        placeholder="ยืนยันรหัสผ่าน"
                                        className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md leading-5 bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] sm:text-sm"
                                    />
                                </div>
                                {errors.confirmPassword && <p className="text-red-500 text-xs">{errors.confirmPassword.message}</p>}
                            </div>

                            <button className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#4285F4] hover:bg-[#3367D6] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#4285F4] transition duration-150">
                                สมัครสมาชิก
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
