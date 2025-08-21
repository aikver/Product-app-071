import { prisma } from '@/lib/prisma'
import { NextResponse } from 'next/server'

// GET: ดึงหมวดหมู่ทั้งหมด
export async function GET() {
  try {
    const categories = await prisma.category.findMany({
      orderBy: { name: 'asc' },
    })
    return NextResponse.json(categories)
  } catch (err) {
    return NextResponse.json({ error: 'ไม่สามารถดึงหมวดหมู่ได้' }, { status: 500 })
  }
}

// POST: เพิ่มหมวดหมู่ใหม่
export async function POST(req: Request) {
  try {
    const body = await req.json()
    if (!body.name) {
      return NextResponse.json({ error: 'ชื่อหมวดหมู่ต้องระบุ' }, { status: 400 })
    }

    const newCategory = await prisma.category.create({
      data: { name: body.name },
    })

    return NextResponse.json(newCategory)
  } catch (err) {
    return NextResponse.json({ error: 'ไม่สามารถสร้างหมวดหมู่ได้' }, { status: 500 })
  }
}
