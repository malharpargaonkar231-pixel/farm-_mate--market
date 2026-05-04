'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { Link } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'

const CATEGORY_KEYS: Record<string, string> = {
  Fertilizers: 'categoryFertilizers',
  Seeds: 'categorySeeds',
  Pesticides: 'categoryPesticides',
  Equipment: 'categoryEquipment',
  Tools: 'categoryTools',
  Other: 'categoryOther',
}

const categoryEmoji: Record<string, string> = {
  Fertilizers: '🌿', Seeds: '🌱', Pesticides: '🧪', Equipment: '🚜', Tools: '🔧', Other: '📦'
}

export default function ProductDetail() {
  const t = useTranslations('AgriStore')
  const params = useParams()
  const [product, setProduct] = useState<any>(null)
  const [activeImage, setActiveImage] = useState(0)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const products = JSON.parse(localStorage.getItem('agriProducts') || '[]')
    const found = products.find((p: any) => p.id === params.id)
    setProduct(found || null)
    setLoading(false)
  }, [params.id])

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8f5f0]">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#2d6a4f]"></div>
    </div>
  )

  if (!product) return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8f5f0]">
      <div className="text-center">
        <div className="text-6xl mb-4">😔</div>
        <h2 className="text-xl font-bold text-gray-800 mb-4">{t('noProducts')}</h2>
        <Link href="/store" className="text-[#2d6a4f] font-semibold hover:underline">{t('backToStore')}</Link>
      </div>
    </div>
  )

  const tags = product.tags ? product.tags.split(',').map((t: string) => t.trim()).filter(Boolean) : []

  return (
    <div className="min-h-screen bg-[#f8f5f0] py-10 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Back */}
        <Link href="/store" className="inline-flex items-center gap-2 text-[#2d6a4f] font-semibold mb-8 hover:underline text-sm">
          {t('backToStore')}
        </Link>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Images */}
          <div>
            <div className="bg-white rounded-2xl border border-[#e8ddd0] overflow-hidden aspect-square flex items-center justify-center mb-3">
              {product.images && product.images.length > 0 ? (
                <img src={product.images[activeImage]} alt={product.productName} className="w-full h-full object-cover" />
              ) : (
                <span className="text-[8rem] opacity-40">{categoryEmoji[product.category] || '📦'}</span>
              )}
            </div>
            {product.images && product.images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto">
                {product.images.map((img: string, i: number) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`flex-shrink-0 w-16 h-16 rounded-xl border-2 overflow-hidden transition-all ${activeImage === i ? 'border-[#2d6a4f]' : 'border-transparent'}`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="bg-[#e8f5e9] text-[#1a4a2e] text-xs font-bold px-3 py-1 rounded-full">
                {categoryEmoji[product.category]} {t(CATEGORY_KEYS[product.category] as any)}
              </span>
              <span className={`text-xs font-bold px-3 py-1 rounded-full ${product.stock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
                {product.stock > 0 ? t('inStock') : t('outOfStock')}
              </span>
            </div>

            <h1 className="text-3xl font-black text-gray-900 mb-2 leading-tight">{product.productName}</h1>

            <div className="flex items-baseline gap-2 mb-6">
              <span className="text-4xl font-black text-[#1a4a2e]">₹{Number(product.price).toLocaleString('en-IN')}</span>
              <span className="text-gray-500">{t('pricePerUnit')} {product.unit}</span>
            </div>

            <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>

            <div className="bg-[#f0faf4] rounded-xl p-4 mb-6">
              <p className="text-sm text-[#2d6a4f] font-semibold">
                {product.stock} {product.unit} {t('stockAvailable')}
              </p>
            </div>

            {tags.length > 0 && (
              <div className="mb-6">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">{t('productTags')}</p>
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag: string) => (
                    <span key={tag} className="bg-gray-100 text-gray-600 text-xs px-3 py-1 rounded-full">#{tag}</span>
                  ))}
                </div>
              </div>
            )}

            <p className="text-xs text-gray-400 mb-6">{t('addedOn')} {new Date(product.createdAt).toLocaleDateString()}</p>

            {/* Seller Card */}
            <div className="bg-white rounded-2xl border border-[#e8ddd0] p-5">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">{t('postedBy')}</p>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-[#2d6a4f] rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {product.sellerName?.charAt(0) || 'S'}
                </div>
                <div>
                  <p className="font-bold text-gray-900">{product.sellerName}</p>
                  <p className="text-sm text-gray-500">📍 {product.sellerLocation}</p>
                </div>
              </div>
              <div className="space-y-3">
                <a
                  href={`tel:${product.sellerPhone}`}
                  className="flex items-center gap-3 w-full bg-[#2d6a4f] text-white px-5 py-3 rounded-xl font-bold hover:bg-[#1a4a2e] transition text-sm"
                >
                  📞 {product.sellerPhone}
                </a>
                <a
                  href={`mailto:${product.sellerEmail}?subject=Inquiry about ${product.productName}`}
                  className="flex items-center gap-3 w-full bg-white border border-[#2d6a4f] text-[#2d6a4f] px-5 py-3 rounded-xl font-bold hover:bg-[#f0faf4] transition text-sm"
                >
                  ✉️ {t('contactSeller')}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
