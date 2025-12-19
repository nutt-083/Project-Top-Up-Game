import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import { Trash2, Plus, User, DollarSign, Users, TrendingUp, XCircle, Home } from "lucide-react";
import { toast } from "react-toastify";

export default function AdminDashboard() {
    const { token } = useAuthStore();
    const [users, setUsers] = useState([]);
    const [stats, setStats] = useState({ totalUsers: 0, totalRevenue: 0, todayTopups: 0 });
    const [showModal, setShowModal] = useState(false);
    const [newUser, setNewUser] = useState({ username: "", password: "", email: "", phone: "", role: "USER" });

    const fetchData = async () => {
        try {
            const [usersRes, statsRes] = await Promise.all([
                axios.get("http://localhost:8888/api/admin/users", { headers: { Authorization: `Bearer ${token}` } }),
                axios.get("http://localhost:8888/api/admin/stats", { headers: { Authorization: `Bearer ${token}` } })
            ]);
            setUsers(usersRes.data);
            setStats(statsRes.data);
        } catch (err) {
            toast.error("Failed to fetch data");
        }
    };

    useEffect(() => {
        fetchData();
    }, [token]);

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this user?")) return;
        try {
            await axios.delete(`http://localhost:8888/api/admin/users/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            toast.success("User deleted");
            fetchData();
        } catch (err) {
            toast.error("Failed to delete user");
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            await axios.post("http://localhost:8888/api/admin/users", newUser, {
                headers: { Authorization: `Bearer ${token}` }
            });
            toast.success("User created");
            setShowModal(false);
            setNewUser({ username: "", password: "", email: "", phone: "", role: "USER" });
            fetchData();
        } catch (err) {
            toast.error("Failed to create user");
        }
    };

    return (
        <div className="min-h-screen bg-[#18181b] p-8">
            <div className="container mx-auto">
                {/* Header */}
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <div className="flex items-center gap-4">
                            <Link to="/" className="bg-gray-700 text-white p-2 rounded-lg hover:bg-gray-600 transition">
                                <Home size={20} />
                            </Link>
                            <div>
                                <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
                                <p className="text-gray-400">จัดการผู้ใช้และสถานะการเติมเงิน</p>
                            </div>
                        </div>
                    </div>
                    <button
                        onClick={() => setShowModal(true)}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700 transition"
                    >
                        <Plus size={20} /> เพิ่มผู้ใช้
                    </button>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white p-6 rounded-xl shadow-sm flex justify-between items-center">
                        <div>
                            <p className="text-gray-500 mb-1">รายได้ทั้งหมด</p>
                            <h3 className="text-2xl font-bold text-gray-800">฿{stats.totalRevenue.toLocaleString()}</h3>
                        </div>
                        <div className="bg-blue-100 p-3 rounded-lg text-blue-600">
                            <DollarSign size={24} />
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm flex justify-between items-center">
                        <div>
                            <p className="text-gray-500 mb-1">ผู้ใช้งานที่ Active</p>
                            <h3 className="text-2xl font-bold text-gray-800">{stats.totalUsers}</h3>
                        </div>
                        <div className="bg-green-100 p-3 rounded-lg text-green-600">
                            <Users size={24} />
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm flex justify-between items-center">
                        <div>
                            <p className="text-gray-500 mb-1">เติมเงินวันนี้</p>
                            <h3 className="text-2xl font-bold text-gray-800">{stats.todayTopups}</h3>
                        </div>
                        <div className="bg-purple-100 p-3 rounded-lg text-purple-600">
                            <TrendingUp size={24} />
                        </div>
                    </div>
                </div>

                {/* User Table */}
                <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                    <div className="p-6 border-b">
                        <h3 className="text-lg font-bold text-gray-800">รายการผู้ใช้</h3>
                        <p className="text-gray-500 text-sm">จัดการและดูข้อมูลผู้ใช้ทั้งหมด</p>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 text-gray-500 text-sm uppercase">
                                <tr>
                                    <th className="p-6 font-medium">ชื่อผู้ใช้</th>
                                    <th className="p-6 font-medium">อีเมล</th>

                                    <th className="p-6 font-medium">ยอดเติมเงิน</th>
                                    <th className="p-6 font-medium">สถานะ</th>
                                    <th className="p-6 font-medium">เติมล่าสุด</th>
                                    <th className="p-6 font-medium text-center">จัดการ</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {users.map((user) => (
                                    <tr key={user.id} className="hover:bg-gray-50 transition">
                                        <td className="p-6">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold">
                                                    {user.username.charAt(0).toUpperCase()}
                                                </div>
                                                <span className="font-medium text-gray-800">{user.username}</span>
                                            </div>
                                        </td>
                                        <td className="p-6 text-gray-600">{user.email || "-"}</td>

                                        <td className="p-6 font-medium text-gray-800">฿{user.totalTopup?.toLocaleString() || "0"}</td>
                                        <td className="p-6">
                                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${user.role === 'ADMIN' ? 'bg-purple-100 text-purple-700' : 'bg-green-100 text-green-700'}`}>
                                                {user.role === 'ADMIN' ? 'Admin' : 'ใช้งานอยู่'}
                                            </span>
                                        </td>
                                        <td className="p-6 text-gray-500 text-sm">
                                            {user.lastTopup ? new Date(user.lastTopup).toLocaleDateString('th-TH') : "-"}
                                        </td>
                                        <td className="p-6 text-center">
                                            <button
                                                onClick={() => handleDelete(user.id)}
                                                className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Add User Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl w-full max-w-md overflow-hidden shadow-2xl relative">
                        {/* Close Button */}
                        <button
                            onClick={() => setShowModal(false)}
                            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition"
                        >
                            <XCircle size={24} />
                        </button>

                        <div className="p-6 border-b">
                            <h2 className="text-xl font-bold text-gray-800">เพิ่มผู้ใช้ใหม่</h2>
                        </div>

                        <form onSubmit={handleCreate} className="p-6 space-y-4">
                            <div className="space-y-1">
                                <label className="text-sm font-medium text-gray-700">ชื่อผู้ใช้</label>
                                <input
                                    type="text"
                                    className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition text-gray-900"
                                    value={newUser.username}
                                    onChange={e => setNewUser({ ...newUser, username: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="space-y-1">
                                <label className="text-sm font-medium text-gray-700">รหัสผ่าน</label>
                                <input
                                    type="password"
                                    className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition text-gray-900"
                                    value={newUser.password}
                                    onChange={e => setNewUser({ ...newUser, password: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="space-y-1">
                                <label className="text-sm font-medium text-gray-700">อีเมล</label>
                                <input
                                    type="email"
                                    className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition text-gray-900"
                                    value={newUser.email}
                                    onChange={e => setNewUser({ ...newUser, email: e.target.value })}
                                />
                            </div>

                            <div className="space-y-1">
                                <label className="text-sm font-medium text-gray-700">เบอร์โทรศัพท์</label>
                                <input
                                    type="text"
                                    className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition text-gray-900"
                                    value={newUser.phone}
                                    onChange={e => setNewUser({ ...newUser, phone: e.target.value })}
                                />
                            </div>

                            <div className="space-y-1">
                                <label className="text-sm font-medium text-gray-700">สถานะ</label>
                                <select
                                    className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition text-gray-900"
                                    value={newUser.role}
                                    onChange={e => setNewUser({ ...newUser, role: e.target.value })}
                                >
                                    <option value="USER">ใช้งานอยู่ (User)</option>
                                    <option value="ADMIN">ผู้ดูแลระบบ (Admin)</option>
                                </select>
                            </div>

                            <div className="flex gap-4 mt-8 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setShowModal(false)}
                                    className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition"
                                >
                                    ยกเลิก
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition shadow-lg shadow-blue-600/30"
                                >
                                    เพิ่มผู้ใช้
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
