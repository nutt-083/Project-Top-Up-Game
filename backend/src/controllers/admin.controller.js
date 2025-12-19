import prisma from "../prismaClient.js";
import bcrypt from "bcryptjs";

export const getUsers = async (req, res) => {
    try {
        const users = await prisma.user.findMany({
            select: {
                id: true,
                username: true,
                email: true,
                phone: true,
                role: true,
                createdAt: true,
                topUp: {
                    select: {
                        amount: true,
                        createdAt: true,
                        status: true
                    }
                }
            }
        });

        // Process users to add stats
        const usersWithStats = users.map(user => {
            const successfulTopups = user.topUp.filter(t => t.status === 'SUCCESS');
            const totalTopup = successfulTopups.reduce((sum, t) => sum + t.amount, 0);
            const lastTopup = successfulTopups.length > 0
                ? successfulTopups.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))[0].createdAt
                : null;

            return {
                ...user,
                totalTopup,
                lastTopup
            };
        });

        res.json(usersWithStats);
    } catch (error) {
        res.status(500).json({ message: "Error fetching users", error: error.message });
    }
};

export const getStats = async (req, res) => {
    try {
        const totalUsers = await prisma.user.count();

        const topups = await prisma.topUp.findMany({
            where: { status: 'SUCCESS' }
        });
        const totalRevenue = topups.reduce((sum, t) => sum + t.amount, 0);

        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const todayTopups = await prisma.topUp.count({
            where: {
                status: 'SUCCESS',
                createdAt: {
                    gte: today
                }
            }
        });

        res.json({
            totalUsers,
            totalRevenue,
            todayTopups
        });
    } catch (error) {
        res.status(500).json({ message: "Error fetching stats", error: error.message });
    }
};

export const createUser = async (req, res) => {
    try {
        const { username, password, email, phone, role } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await prisma.user.create({
            data: {
                username,
                email,
                password: hashedPassword,
                phone,
                role: role || "USER"
            }
        });

        res.status(201).json(newUser);
    } catch (error) {
        res.status(400).json({ message: "Error creating user", error: error.message });
    }
};

export const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.user.delete({ where: { id: parseInt(id) } });
        res.json({ message: "User deleted successfully" });
    } catch (error) {
        res.status(400).json({ message: "Error deleting user", error: error.message });
    }
};
