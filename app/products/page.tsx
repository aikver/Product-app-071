'use client'

import { useEffect, useState } from 'react'

type Category = {
  id: number
  name: string
}

type Product = {
  id: number
  name: string
  description: string
  price: number
  imageUrl?: string // เพิ่มฟิลด์รูปภาพ (optional)
  category?: Category // หมวดหมู่อาจเป็น undefined
}

export default function ProductPage() {
  const [categories, setCategory] = useState<Category[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [selectedCategory, setSelectedCategory] = useState<number | 'all'>('all')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [prodRes, catRes] = await Promise.all([
          fetch('/api/products'),
          fetch('/api/categories'),
        ])
        if (!prodRes.ok) throw new Error('ไม่สามารถดึงข้อมูลสินค้าได้')
        if (!catRes.ok) throw new Error('ไม่สามารถดึงข้อมูลหมวดหมู่ได้')

        const prods = await prodRes.json()
        const cats = await catRes.json()

        setProducts(prods)
        setCategory(cats)
      } catch (err: any) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  if (loading) return <div className="p-6 animate-pulse text-gray-500">กำลังโหลด...</div>
  if (error) return <div className="p-6 text-red-600">เกิดข้อผิดพลาด: {error}</div>

  const filteredProducts =
    selectedCategory === 'all'
      ? products
      : products.filter((p) => p.category?.id === selectedCategory)

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-center text-blue-700">📦 ร้านคาเฟ่ STATUS</h1>

      {/* Filter & Add Buttons */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
        <select
          value={selectedCategory}
          onChange={(e) =>
            setSelectedCategory(e.target.value === 'all' ? 'all' : parseInt(e.target.value))
          }
          className="border p-2 rounded-lg"
        >
          <option value="all">ทั้งหมด</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>

        <div className="flex gap-2">
          <a
            href="/categories/new"
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
          >
            + หมวดหมู่ใหม่
          </a>
          <a
            href="/products/new"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
          >
            + สินค้าใหม่
          </a>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <p className="text-gray-500 text-center">ไม่มีสินค้าที่จะแสดง</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            
            <div
              key={product.id}
              className="p-5 border rounded-2xl shadow-md bg-white hover:shadow-xl hover:-translate-y-1 transition transform duration-200"
            >
              {/* แสดงรูปสินค้า ถ้ามี */}
              {product.imageUrl ? (
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-48 object-cover rounded-lg mb-4"
                />
              ) : (
                <div className="w-full h-48 bg-gray-100 rounded-lg mb-4 flex items-center justify-center text-gray-400">
                  ไม่มีรูปภาพ
                </div>
              )}
              

              <div className="flex justify-between items-start mb-2">
                <h2 className="text-lg font-semibold text-gray-800">{product.name}</h2>
                <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-700">
                  {product.category?.name || 'ไม่มีหมวดหมู่'}
                </span>
              </div>
              <p className="text-sm text-gray-600 line-clamp-2 mb-3">{product.description}</p>
              <p className="text-lg text-green-700 font-bold">💰 {product.price.toLocaleString()} บาท</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
