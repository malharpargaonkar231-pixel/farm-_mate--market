'use client'

import { useState, useEffect, useMemo } from 'react'
import { Link } from '@/i18n/navigation'
import { useTranslations } from 'next-intl'

interface Product {
  id: string
  productName: string
  category: string
  unit: string
  description: string
  price: number
  stock: number
  tags: string
  sellerName: string
  sellerLocation: string
  sellerPhone: string
  sellerEmail: string
  images: string[]
  createdAt: string
}

const CATEGORY_KEYS: Record<string, string> = {
  Fertilizers: 'categoryFertilizers',
  Seeds: 'categorySeeds',
  Pesticides: 'categoryPesticides',
  Equipment: 'categoryEquipment',
  Tools: 'categoryTools',
  Other: 'categoryOther',
}

const CATEGORIES = Object.keys(CATEGORY_KEYS)

export default function AgriStore() {
  const t = useTranslations('AgriStore')
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [sort, setSort] = useState('newest')

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('agriProducts') || '[]')
    setProducts(stored)
    setLoading(false)
  }, [])

  const filtered = useMemo(() => {
    let list = [...products]
    if (search) {
      const q = search.toLowerCase()
      list = list.filter(p =>
        p.productName.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.toLowerCase().includes(q) ||
        p.sellerLocation.toLowerCase().includes(q)
      )
    }
    if (category) list = list.filter(p => p.category === category)
    if (sort === 'newest') list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    if (sort === 'priceLow') list.sort((a, b) => a.price - b.price)
    if (sort === 'priceHigh') list.sort((a, b) => b.price - a.price)
    return list
  }, [products, search, category, sort])

  const categoryEmoji: Record<string, string> = {
    Fertilizers: '🌿', Seeds: '🌱', Pesticides: '🧪', Equipment: '🚜', Tools: '🔧', Other: '📦'
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f8f5f0]">
        <div className="text-center">
          <div className="text-5xl mb-4 animate-bounce">🌾</div>
          <p className="text-[#5a4a3a] font-medium">{t('loading')}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#f8f5f0]">
      {/* Hero Banner */}
      <div className="bg-gradient-to-br from-[#1a4a2e] via-[#2d6a4f] to-[#40916c] text-white py-14 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-4xl">🛒</span>
                <h1 className="text-4xl font-black tracking-tight">{t('title')}</h1>
              </div>
              <p className="text-green-100 text-lg max-w-xl">{t('subtitle')}</p>
              <p className="text-green-200 text-sm mt-2 font-medium">
                {filtered.length} {t('resultsCount')}
              </p>
            </div>
            <Link
              href="/store/create"
              className="flex-shrink-0 bg-white text-[#1a4a2e] px-7 py-3.5 rounded-2xl font-bold text-sm hover:bg-green-50 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 flex items-center gap-2"
            >
              <span>+</span> {t('listProduct')}
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-sm border border-[#e8ddd0] p-5 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg">🔍</span>
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder={t('searchPlaceholder')}
                className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-400 focus:border-transparent outline-none transition text-sm"
              />
            </div>
            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
              className="px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-green-400 outline-none text-sm bg-white min-w-[160px]"
            >
              <option value="newest">{t('sortNewest')}</option>
              <option value="priceLow">{t('sortPriceLow')}</option>
              <option value="priceHigh">{t('sortPriceHigh')}</option>
            </select>
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap gap-2 mt-4">
            <button
              onClick={() => setCategory('')}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all ${
                category === '' ? 'bg-[#2d6a4f] text-white shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {t('allCategories')}
            </button>
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat === category ? '' : cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all flex items-center gap-1.5 ${
                  category === cat ? 'bg-[#2d6a4f] text-white shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                <span>{categoryEmoji[cat]}</span>
                {t(CATEGORY_KEYS[cat] as any)}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-3xl border border-dashed border-[#c8b8a8]">
            <div className="text-7xl mb-5">🌾</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">{t('noProducts')}</h3>
            <p className="text-gray-500 mb-6">{t('noProductsSubtitle')}</p>
            {(search || category) && (
              <button
                onClick={() => { setSearch(''); setCategory('') }}
                className="text-[#2d6a4f] font-semibold hover:underline"
              >
                {t('clearFilters')}
              </button>
            )}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map(product => (
              <Link
                key={product.id}
                href={`/store/${product.id}` as any}
                className="group bg-white rounded-2xl border border-[#e8ddd0] overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                {/* Image */}
                <div className="relative bg-gradient-to-br from-[#e8f5e9] to-[#f1f8e9] h-48 flex items-center justify-center overflow-hidden">
                  {product.images && product.images.length > 0 ? (
                    <img src={product.images[0]} alt={product.productName} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <span className="text-6xl opacity-60">{categoryEmoji[product.category] || '📦'}</span>
                  )}
                  <div className="absolute top-3 left-3">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${product.stock > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
                      {product.stock > 0 ? t('inStock') : t('outOfStock')}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span className="text-xs font-semibold bg-white/90 text-gray-600 px-2.5 py-1 rounded-full">
                      {categoryEmoji[product.category]} {t(CATEGORY_KEYS[product.category] as any)}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 flex flex-col flex-1">
                  <h3 className="font-bold text-gray-900 text-base mb-1 line-clamp-2 group-hover:text-[#2d6a4f] transition-colors">{product.productName}</h3>
                  <p className="text-gray-500 text-xs mb-3 line-clamp-2">{product.description}</p>

                  <div className="mt-auto">
                    <div className="flex items-end justify-between mb-3">
                      <div>
                        <span className="text-2xl font-black text-[#1a4a2e]">₹{product.price.toLocaleString('en-IN')}</span>
                        <span className="text-gray-400 text-xs ml-1">{t('pricePerUnit')} {product.unit}</span>
                      </div>
                      <span className="text-xs text-gray-400">{product.stock} {t('stockAvailable')}</span>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-gray-500 border-t border-gray-100 pt-3">
                      <span>📍</span>
                      <span className="truncate">{product.sellerLocation}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
