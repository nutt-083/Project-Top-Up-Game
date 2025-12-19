import { create } from "zustand";
import axiosClient from "../api/axiosInstance";

const savedUser = localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")) : null;
const savedToken = localStorage.getItem("token");

export const useAuthStore = create((set) => ({
    user: savedUser,
    token: savedToken,
    setAuth: (user, token) => {
        set({ user, token });
        localStorage.setItem("user", JSON.stringify(user));
        localStorage.setItem("token", token);
    },
    clearAuth: () => {
        set({ user: null, token: null });
        localStorage.removeItem("user");
        localStorage.removeItem("token");
    },
    updateProfile: async (data) => {
        try {
            const res = await axiosClient.put("/auth/update", data);
            const updatedUser = res.data.user;

            set((state) => {
                const newUser = { ...state.user, ...updatedUser };
                localStorage.setItem("user", JSON.stringify(newUser));
                return { user: newUser };
            });
            return { success: true, message: "อัปเดตข้อมูลสำเร็จ" };
        } catch (error) {
            return { success: false, error: error.response?.data?.message || "อัปเดตล้มเหลว" };
        }
    }
}));
