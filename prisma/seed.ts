import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();


async function seedCategory() {
    await prisma.category.createMany({
        data: [{
            name: "tec",
        },
        {
            name: "Donut"
        },
        {
            name: "tea"
        }
        ]
    })
}

async function seedProduct() {
    await prisma.product.create({
        data:
        {
            name: "Notebook",
            description: "14 inch, Intel i5",
            price: 23900,
            category: {
                connect: { name: "tec" }, // 🔗 connect by name instead of id
            },
        },
    });

    await prisma.product.create({
        data:
        {
            name: "Strewberry Donut",
            description: "Love her so much",
            price: 99999999,
            category: {
                connect: { name: "Donut" }, // 🔗 connect by name instead of id
            },
        },
    });

    await prisma.product.create({
        data:
        {
            name: "tea or",
            description: "เครื่องดื่ม มักจะเป็นสิ่งที่มนุษย์จัดเตรียมสำหรับดื่ม มีสถานะเป็นของเหลว และมักจะมีน้ำเป็นส่วนประกอบหลัก เครื่องดื่มอาจเป็นปัจจัยในการดำรงชีพ",
            price: 1659,
            category: {
                connect: { name: "tea" }, // 🔗 connect by name instead of id
            },
        },
    });
}
async function main() {
    // await prisma.product.deleteMany({}); //ลบทั้งหมด
    await seedCategory();
    await seedProduct();
    await seedUser();

    console.log(" Seeded data successfully!");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
async function seedUser() {
    await prisma.user.create({
        data: {
            name: "aikver",
            email: "aikver7879@gmail.com.com",
            password: "123456789",

        },
    });
}
