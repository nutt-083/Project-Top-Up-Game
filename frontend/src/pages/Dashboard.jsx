import React, { useEffect, useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";
import { User, ShoppingCart, History, Clock, Phone, Facebook, MessageCircle, XCircle, LogOut, Edit2, Save, X } from "lucide-react";
import { toast } from "react-toastify";

export default function Dashboard() {
    const navigate = useNavigate();
    const { user, clearAuth, updateProfile } = useAuthStore();

    const [isEditing, setIsEditing] = useState(false);
    const [editForm, setEditForm] = useState({ username: "", phone: "" });
    const [isLoading, setIsLoading] = useState(false);

    const handleSave = async () => {
        setIsLoading(true);
        const res = await updateProfile(editForm);
        setIsLoading(false);

        if (res.success) {
            toast.success(res.message);
            setIsEditing(false);
        } else {
            toast.error(res.error);
        }
    };


    const logout = () => {
        clearAuth();
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    }

    useEffect(()=>{
        if(!user) window.location.reload()
    },[])

    // Mock Data
    // Real Data from Store
    const userData = {
        uid: user?.id,
        username: user?.username,
        email: user?.email,
        phone: user?.phone,
        lastLogin: new Date().toLocaleString(), // Mock for now, or store in DB
        credit: 0.00,
        points: 0.00
    };

    console.log(userData)

 return (
        <div className="min-h-screen bg-[#18181b] pb-20">
            <Header />

            {/* Marquee */}
            <div className="bg-white text-red-600 py-2 overflow-hidden whitespace-nowrap">
                <div className="container mx-auto px-4 animate-marquee inline-block">
                    clowntopup เติมเกมออนไลน์คุ้มค่า ทำรายการรวดเร็วทันใจภายใน 1 นาทีผ่านระบบเติมเกมอัตโนมัติ พร้อมบริการคุณตลอด 24 ชั่วโมง
                </div>
            </div>

            <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row gap-6">

                {/* Sidebar */}
                <div className="w-full md:w-1/4 space-y-1">
                    <div className="bg-[#D4AF37] text-black p-4 rounded-t-lg font-bold flex items-center gap-2">
                        <User size={20} /> ข้อมูลสมาชิก
                    </div>
                    <div className="bg-white text-gray-700">
                        {user?.role === 'ADMIN' && (
                            <button onClick={() => navigate("/admin")} className="w-full text-left p-4 hover:bg-gray-100 border-b flex items-center gap-2">
                                <User size={18} /> สถานะสมาชิก
                            </button>
                        )}
                        <button onClick={logout} className="w-full text-left p-4 hover:bg-red-50 text-red-600 flex items-center gap-2">
                            <LogOut size={18} /> ออกจากระบบ
                        </button>
                    </div>
                </div>

                {/* Main Content */}
                <div className="w-full md:w-3/4 space-y-6">

                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-white rounded-lg overflow-hidden shadow">
                            <div className="bg-[#22c55e] text-white py-3 px-4 text-center font-bold text-lg">
                                เครดิตคงเหลือ
                            </div>
                            <div className="p-8 text-center text-4xl font-bold text-gray-800">
                                {userData.credit.toFixed(2)}
                            </div>
                        </div>
                        <div className="bg-white rounded-lg overflow-hidden shadow">
                            <div className="bg-[#dc2626] text-white py-3 px-4 text-center font-bold text-lg">
                                Clown Point
                            </div>
                            <div className="p-8 text-center text-4xl font-bold text-gray-800">
                                {userData.points.toFixed(2)}
                            </div>
                        </div>
                    </div>

                    {/* Member Info */}
                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex justify-between items-center mb-6 border-b pb-4">
                            <h2 className="text-2xl font-bold">ข้อมูลสมาชิก</h2>
                            {!isEditing ? (
                                <button
                                    onClick={() => {
                                        setEditForm({ username: user?.username || "", phone: user?.phone || "" });
                                        setIsEditing(true);
                                    }}
                                    className="text-[#D4AF37] hover:text-yellow-600 font-medium flex items-center gap-1"
                                >
                                    <Edit2 size={18} /> แก้ไขข้อมูล
                                </button>
                            ) : (
                                <div className="flex gap-2">
                                    <button
                                        onClick={handleSave}
                                        disabled={isLoading}
                                        className="text-green-600 hover:text-green-700 font-medium flex items-center gap-1"
                                    >
                                        <Save size={18} /> บันทึก
                                    </button>
                                    <button
                                        onClick={() => setIsEditing(false)}
                                        className="text-red-500 hover:text-red-600 font-medium flex items-center gap-1"
                                    >
                                        <X size={18} /> ยกเลิก
                                    </button>
                                </div>
                            )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            {/* UID */}
                            <div className="space-y-2">
                                <label className="font-semibold text-gray-700">ยูเซอร์ไอดี (UID):</label>
                                <div className="flex items-center border rounded p-3 bg-gray-50">
                                    <User className="mr-3 text-black" size={20} />
                                    <span className="text-black font-bold text-lg">{userData.uid}</span>
                                </div>
                            </div>

                            {/* Username */}
                            <div className="space-y-2">
                                <label className="font-semibold text-gray-700">ชื่อผู้ใช้งาน:</label>
                                <div className={`flex items-center border rounded p-3 ${isEditing ? 'bg-white border-[#D4AF37] ring-1 ring-[#D4AF37]' : 'bg-gray-50'}`}>
                                    {isEditing ? (
                                        <input
                                            value={editForm.username}
                                            onChange={(e) => setEditForm({ ...editForm, username: e.target.value })}
                                            className="w-full outline-none bg-transparent text-black font-bold text-lg"
                                            placeholder="ชื่อผู้ใช้งาน"
                                        />
                                    ) : (
                                        <span className="font-bold text-lg text-black">{userData.username}</span>
                                    )}
                                </div>
                            </div>

                            {/* Phone */}
                            <div className="space-y-2">
                                <label className="font-semibold text-gray-700">เบอร์โทรศัพท์:</label>
                                <div className={`flex items-center border rounded p-3 ${isEditing ? 'bg-white border-[#D4AF37] ring-1 ring-[#D4AF37]' : 'bg-gray-50'}`}>
                                    <Phone className="mr-3 text-black" size={20} />
                                    {isEditing ? (
                                        <input
                                            value={editForm.phone}
                                            onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                                            className="w-full outline-none bg-transparent text-black font-bold text-lg"
                                            placeholder="เบอร์โทรศัพท์"
                                        />
                                    ) : (
                                        <span className="text-black font-bold text-lg">{userData.phone}</span>
                                    )}
                                </div>
                            </div>

                            {/* Line Notify */}
                            <div className="space-y-2">
                                <label className="font-semibold text-gray-700">รับข้อความแจ้งเตือนทาง Line:</label>
                                <div className="flex">
                                    <div className="flex-1 flex items-center border rounded-l p-3 bg-gray-50">
                                        <MessageCircle className="mr-3 text-black" size={20} />
                                        <span className="text-black font-bold text-lg">ยังไม่ลงทะเบียน</span>
                                    </div>
                                    <button className="bg-[#dc2626] text-white px-6 rounded-r font-bold hover:bg-red-700 transition">
                                        ลงทะเบียน
                                    </button>
                                </div>
                            </div>

                            {/* Last Login */}
                            <div className="space-y-2">
                                <label className="font-semibold text-gray-700">เข้าระบบล่าสุด:</label>
                                <div className="flex items-center border rounded p-3 bg-gray-50">
                                    <Clock className="mr-3 text-black" size={20} />
                                    <span className="text-black font-bold text-lg">{userData.lastLogin}</span>
                                </div>
                            </div>

                            {/* Verification Status */}
                            <div className="space-y-2">
                                <label className="font-semibold text-gray-700">สถานะยืนยันตัวตน</label>
                                <div className="flex items-center border rounded p-3 bg-gray-50">
                                    <XCircle className="mr-3 text-black" size={20} />
                                    <span className="text-black font-bold text-lg">ยังไม่ยืนยันตัวตน</span>
                                </div>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
