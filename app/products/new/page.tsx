'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

type Category = {
  id: number
  name: string
}

export default function NewProductPage() {
  const router = useRouter()
  const [categories, setCategories] = useState<Category[]>([])
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [price, setPrice] = useState('')
  const [categoryId, setCategoryId] = useState<number | ''>('')
  const [imageUrl, setImageUrl] = useState('') // เพิ่ม state สำหรับรูป
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch('/api/categories')
        if (!res.ok) throw new Error('ไม่สามารถดึงหมวดหมู่ได้')
        const data = await res.json()
        setCategories(data)
      } catch (err: any) {
        setError(err.message)
      }
    }
    fetchCategories()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!categoryId) return alert('กรุณาเลือกหมวดหมู่')
    setLoading(true)
    setError(null)

    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          description,
          price: parseFloat(price),
          categoryId, 
          imageUrl, // ส่งรูปไปด้วย
        }),
      })
      if (!res.ok) throw new Error('ไม่สามารถเพิ่มสินค้าได้')

      setName('')
      setDescription('')
      setPrice('')
      setCategoryId('')
      setImageUrl('')
      router.push('/products')
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-4">➕ เพิ่มสินค้าใหม่</h1>
      {error && <p className="text-red-600 mb-2">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="ชื่อสินค้า"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-2 border rounded"
          required
        />

        <textarea
          placeholder="รายละเอียดสินค้า"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full p-2 border rounded"
          required
        />

        <input
          type="number"
          placeholder="ราคาสินค้า"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="w-full p-2 border rounded"
          required
        />

        <select
          value={categoryId}
          onChange={(e) => setCategoryId(parseInt(e.target.value))}
          className="w-full p-2 border rounded"
          required
        >
          <option value="">-- เลือกหมวดหมู่ --</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>

        {/* ฟิลด์เพิ่ม URL รูปสินค้า */}
        <input
          type="text"
          placeholder="URL รูปสินค้า (ถ้ามี)"
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          className="w-full p-2 border rounded"
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
        >
          {loading ? 'กำลังบันทึก...' : 'เพิ่มสินค้า'}
        </button>
      </form>
    </div>
  )
}
