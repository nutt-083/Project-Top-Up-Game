import prisma from "./src/prismaClient.js";

async function checkUser() {
    const user = await prisma.user.findUnique({
        where: { username: "admin_test" }
    });
    console.log("User:", user);
}

checkUser()
    .catch(e => console.error(e))
    .finally(async () => {
        await prisma.$disconnect();
    });
