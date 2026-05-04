'use client'

import { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { Link } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'

const CATEGORIES = ['Fertilizers', 'Seeds', 'Pesticides', 'Equipment', 'Tools', 'Other']
const CATEGORY_KEYS: Record<string, string> = {
  Fertilizers: 'categoryFertilizers',
  Seeds: 'categorySeeds',
  Pesticides: 'categoryPesticides',
  Equipment: 'categoryEquipment',
  Tools: 'categoryTools',
  Other: 'categoryOther',
}

export default function CreateProduct() {
  const t = useTranslations('AgriStore')
  const router = useRouter()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [dragOver, setDragOver] = useState(false)
  const [images, setImages] = useState<string[]>([])

  const [form, setForm] = useState({
    productName: '',
    category: '',
    unit: '',
    description: '',
    price: '',
    stock: '',
    tags: '',
    sellerName: '',
    sellerLocation: '',
    sellerPhone: '',
    sellerEmail: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const processImageFile = (file: File) => {
    if (!file.type.startsWith('image/')) return
    const reader = new FileReader()
    reader.onload = (e) => {
      const result = e.target?.result as string
      setImages(prev => [...prev, result])
    }
    reader.readAsDataURL(file)
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || [])
    files.forEach(processImageFile)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    const files = Array.from(e.dataTransfer.files)
    files.forEach(processImageFile)
  }

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)

    const product = {
      id: `product_${Date.now()}`,
      ...form,
      price: parseFloat(form.price),
      stock: parseInt(form.stock),
      images,
      createdAt: new Date().toISOString(),
    }

    const existing = JSON.parse(localStorage.getItem('agriProducts') || '[]')
    localStorage.setItem('agriProducts', JSON.stringify([product, ...existing]))

    setTimeout(() => {
      setSubmitting(false)
      setSuccess(true)
      setTimeout(() => router.push('/store'), 1500)
    }, 800)
  }

  if (success) {
    return (
      <div className="min-h-screen bg-[#f8f5f0] flex items-center justify-center">
        <div className="text-center">
          <div className="text-7xl mb-5 animate-bounce">✅</div>
          <h2 className="text-2xl font-black text-[#1a4a2e] mb-2">{t('successMessage')}</h2>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#f8f5f0] py-10 px-4">
      <div className="max-w-3xl mx-auto">
        <Link href="/store" className="inline-flex items-center gap-2 text-[#2d6a4f] font-semibold mb-8 hover:underline text-sm">
          {t('backToStore')}
        </Link>

        <div className="bg-white rounded-3xl shadow-sm border border-[#e8ddd0] overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#1a4a2e] to-[#2d6a4f] px-8 py-8">
            <div className="flex items-center gap-3">
              <span className="text-3xl">🛒</span>
              <div>
                <h1 className="text-2xl font-black text-white">{t('uploadTitle')}</h1>
                <p className="text-green-200 text-sm mt-1">{t('uploadSubtitle')}</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-8">
            {/* Product Info */}
            <section>
              <h2 className="text-base font-bold text-gray-800 border-b border-gray-100 pb-3 mb-5 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#e8f5e9] text-[#2d6a4f] flex items-center justify-center text-xs font-black">1</span>
                {t('productInfo')}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">{t('productName')} *</label>
                  <input name="productName" required value={form.productName} onChange={handleChange}
                    placeholder={t('productNamePlaceholder')}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-400 focus:border-transparent outline-none transition text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">{t('category')} *</label>
                  <select name="category" required value={form.category} onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-400 outline-none transition text-sm bg-white">
                    <option value="">{t('selectCategory')}</option>
                    {CATEGORIES.map(cat => (
                      <option key={cat} value={cat}>{t(CATEGORY_KEYS[cat] as any)}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">{t('unit')} *</label>
                  <input name="unit" required value={form.unit} onChange={handleChange}
                    placeholder={t('unitPlaceholder')}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-400 focus:border-transparent outline-none transition text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">{t('price')} *</label>
                  <input name="price" type="number" required min="0" value={form.price} onChange={handleChange}
                    placeholder={t('pricePlaceholder')}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-400 focus:border-transparent outline-none transition text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">{t('stock')} *</label>
                  <input name="stock" type="number" required min="0" value={form.stock} onChange={handleChange}
                    placeholder={t('stockPlaceholder')}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-400 focus:border-transparent outline-none transition text-sm" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">{t('description')} *</label>
                  <textarea name="description" required rows={3} value={form.description} onChange={handleChange}
                    placeholder={t('descriptionPlaceholder')}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-400 focus:border-transparent outline-none transition text-sm resize-none" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">{t('tags')}</label>
                  <input name="tags" value={form.tags} onChange={handleChange}
                    placeholder={t('tagsPlaceholder')}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-400 focus:border-transparent outline-none transition text-sm" />
                </div>
              </div>
            </section>

            {/* Image Upload */}
            <section>
              <h2 className="text-base font-bold text-gray-800 border-b border-gray-100 pb-3 mb-5 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#e8f5e9] text-[#2d6a4f] flex items-center justify-center text-xs font-black">2</span>
                {t('productImages')}
              </h2>

              {/* Drop Zone */}
              <div
                onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`relative border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${
                  dragOver ? 'border-[#2d6a4f] bg-[#f0faf4]' : 'border-gray-200 hover:border-[#2d6a4f] hover:bg-[#fafff9]'
                }`}
              >
                <input ref={fileInputRef} type="file" accept="image/*" multiple onChange={handleFileChange} className="hidden" />
                <div className="text-4xl mb-3">📸</div>
                <p className="font-semibold text-gray-700 text-sm">{t('uploadImages')}</p>
                <p className="text-xs text-gray-400 mt-1">{t('uploadImagesHint')}</p>
              </div>

              {/* Image Previews */}
              {images.length > 0 && (
                <div className="grid grid-cols-4 gap-3 mt-4">
                  {images.map((img, i) => (
                    <div key={i} className="relative group aspect-square rounded-xl overflow-hidden border border-gray-200">
                      <img src={img} alt="" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => removeImage(i)}
                        className="absolute inset-0 bg-black/50 text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-lg font-bold"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Seller Info */}
            <section>
              <h2 className="text-base font-bold text-gray-800 border-b border-gray-100 pb-3 mb-5 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#e8f5e9] text-[#2d6a4f] flex items-center justify-center text-xs font-black">3</span>
                {t('sellerInfo')}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">{t('sellerName')} *</label>
                  <input name="sellerName" required value={form.sellerName} onChange={handleChange}
                    placeholder={t('sellerNamePlaceholder')}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-400 focus:border-transparent outline-none transition text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">{t('sellerLocation')} *</label>
                  <input name="sellerLocation" required value={form.sellerLocation} onChange={handleChange}
                    placeholder={t('sellerLocationPlaceholder')}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-400 focus:border-transparent outline-none transition text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">{t('sellerPhone')} *</label>
                  <input name="sellerPhone" type="tel" required value={form.sellerPhone} onChange={handleChange}
                    placeholder={t('sellerPhonePlaceholder')}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-400 focus:border-transparent outline-none transition text-sm" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">{t('sellerEmail')} *</label>
                  <input name="sellerEmail" type="email" required value={form.sellerEmail} onChange={handleChange}
                    placeholder={t('sellerEmailPlaceholder')}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-400 focus:border-transparent outline-none transition text-sm" />
                </div>
              </div>
            </section>

            <button
              type="submit"
              disabled={submitting}
              className={`w-full py-4 rounded-2xl font-black text-base transition-all ${
                submitting
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-gradient-to-r from-[#1a4a2e] to-[#2d6a4f] text-white hover:shadow-xl hover:-translate-y-0.5'
              }`}
            >
              {submitting ? t('publishing') : t('publishButton')}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
