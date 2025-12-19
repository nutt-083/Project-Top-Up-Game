import prisma from "../prismaClient.js";

export async function createTopUp(req, res, next) {
    try {
        const { amount, gameId, paymentId } = req.body;
        const userId = req.user?.id;
        const topup = await prisma.topUp.create({
            data: {
                amount: Number(amount),
                status: "PENDING",
                userId,
                gameId: gameId ? Number(gameId) : undefined,
                paymentId: paymentId ? Number(paymentId) : undefined
            }
        });
        res.status(201).json({ topup });
    } catch (err) {
        next(err);
    }
}
