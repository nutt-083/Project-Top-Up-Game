import React from "react";
import { Link } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import { Facebook, MessageCircle, User, Lock } from "lucide-react";

export default function Header() {
    const { user } = useAuthStore();
    return (
        <div className="w-full">
            {/* Top Bar */}
            <div className="bg-[#D4AF37] text-black py-1 px-4 text-sm font-medium">
                <div className="container mx-auto flex justify-between items-center">
                    <div className="flex items-center gap-4">
                        <span>ติดต่อเรา :</span>
                        <a href="#" className="flex items-center gap-1 hover:underline"><Facebook size={16} /> CLOWN TOPUP</a>
                        <a href="#" className="flex items-center gap-1 hover:underline"><MessageCircle size={16} /> @clowntopup</a>
                    </div>
                    <div className="flex items-center gap-4">
                        {user ? (
                            <>
                                {user.role === 'ADMIN' && (
                                    <>
                                        <Link to="/admin" className="flex items-center gap-1 hover:underline font-bold text-red-600">
                                            <Lock size={16} /> ADMIN
                                        </Link>
                                        <span className="text-black/50">|</span>
                                    </>
                                )}
                                <Link to="/member" className="flex items-center gap-1 hover:underline font-bold">
                                    <User size={16} /> {user.username || user.phone}
                                </Link>
                            </>
                        ) : (
                            <>
                                <Link to="/register" className="flex items-center gap-1 hover:underline"><User size={16} /> สมัครสมาชิก</Link>
                                <span className="text-black/50">|</span>
                                <Link to="/login" className="flex items-center gap-1 hover:underline"><Lock size={16} /> เข้าสู่ระบบ</Link>
                            </>
                        )}
                    </div>
                </div>
            </div>

            {/* Navbar */}
            <div className="bg-[#202020] py-4 border-b border-white/10">
                <div className="container mx-auto flex justify-between items-center px-4">
                    <Link to="/" className="text-2xl font-bold flex items-center gap-2">
                        <span className="text-white">CLOWN</span>
                        <span className="text-[#D4AF37]">TOPUP</span>
                    </Link>

                    <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-300">
                        <Link to="/" className="hover:text-[#D4AF37] transition">หน้าแรก</Link>
                        <Link to="/member" className="hover:text-[#D4AF37] transition">ข้อมูลสมาชิก</Link>

                    </nav>
                </div>
            </div>
        </div>
    );
}
