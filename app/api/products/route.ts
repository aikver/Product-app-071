import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

// GET: ดึงข้อมูลสินค้า
export async function GET() {
  const products = await prisma.product.findMany({
    include: {
      category: true, // ✅ ดึงข้อมูลหมวดหมู่มาด้วย
    },
  })
  return NextResponse.json(products)
}

// POST: เพิ่มสินค้าใหม่
export async function POST(req: Request) {
  const body = await req.json()
  const newProduct = await prisma.product.create({
    data: {
      name: body.name,
      description: body.description,
      price: body.price,
      imageUrl: body.imageUrl, 
     category: {
        connect: { id: body.categoryId } // ✅ ต้องใช้ connect
      },
    },
  })
  return NextResponse.json(newProduct)
}
