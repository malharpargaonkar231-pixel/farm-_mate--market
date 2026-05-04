'use client'

import { useState, useEffect, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { getPincodeDetails } from '@/utils/location'

function CreateProfileContent() {
  const t = useTranslations('CreateProfile')
  const router = useRouter()
  const searchParams = useSearchParams()
  const typeParam = searchParams.get('type')

  const [userType, setUserType] = useState<'landowner' | 'farmer'>(
    (typeParam as 'landowner' | 'farmer') || 'landowner'
  )

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    description: '',
    experience: '',
    specialties: '',
    yearsOfExperience: '',
    experienceLevel: 'Intermediate',
    crops: '',
    availability: 'Full-time',
    certifications: '',
    expectedRate: '',
    pincode: '',
  })

  const handlePincodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value
    setFormData(prev => ({ ...prev, pincode: val }))

    if (val.length === 6) {
      const fetchDetails = async () => {
        const details = await getPincodeDetails(val)
        if (details) {
          setFormData(prev => ({
            ...prev,
            pincode: val,
            location: `${details.city}, ${details.state}`,
            latitude: details.latitude,
            longitude: details.longitude
          } as any))
        }
      }
      fetchDetails()
    }
  }

  useEffect(() => {
    if (typeParam === 'farmer' || typeParam === 'landowner') {
      setUserType(typeParam)
    }
  }, [typeParam])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const profile = {
      id: Date.now().toString(),
      type: userType,
      ...formData,
      createdAt: new Date().toISOString(),
    }

    const existingProfiles = JSON.parse(localStorage.getItem('profiles') || '[]')
    localStorage.setItem('profiles', JSON.stringify([...existingProfiles, profile]))

    if (userType === 'landowner') {
      router.push('/listings/lands?newProfile=true')
    } else {
      router.push('/listings/farmers')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          <div className="bg-primary-900 px-8 py-10 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1625246333195-f819634473ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-10"></div>
            <div className="relative z-10">
              <h2 className="text-3xl font-bold text-white mb-2">{t('title')}</h2>
              <p className="text-primary-200">{t('subtitle')}</p>
            </div>
          </div>

          <div className="px-8 py-6 bg-gray-50 border-b border-gray-100 flex justify-center">
            <div className="bg-white p-1 rounded-xl shadow-sm border border-gray-200 inline-flex">
              <button
                onClick={() => setUserType('landowner')}
                className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${userType === 'landowner' ? 'bg-primary-600 text-white shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
              >
                {t('iOwnLand')}
              </button>
              <button
                onClick={() => setUserType('farmer')}
                className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${userType === 'farmer' ? 'bg-primary-600 text-white shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
              >
                {t('iAmFarmer')}
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-8">
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-gray-900 border-b border-gray-100 pb-2 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center text-xs">1</span>
                {t('personalInfo')}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('fullName')}</label>
                  <input type="text" required className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('emailAddress')}</label>
                  <input type="email" required className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('phoneNumber')}</label>
                  <input type="tel" required className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('pincode')}</label>
                  <input type="text" maxLength={6} className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition" value={formData.pincode} onChange={handlePincodeChange} placeholder={t('pincodePlaceholder')} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('location')}</label>
                  <input type="text" required className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition bg-gray-50" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} placeholder={t('locationPlaceholder')} />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t('bioDescription')}</label>
                <textarea required rows={4} className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition" placeholder={t('bioPlaceholder')} value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
              </div>
            </div>

            {userType === 'farmer' && (
              <div className="space-y-6 animate-fadeIn">
                <h3 className="text-lg font-semibold text-gray-900 border-b border-gray-100 pb-2 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center text-xs">2</span>
                  {t('experienceExpertise')}
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{t('yearsOfExperience')}</label>
                    <input type="text" className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition" value={formData.yearsOfExperience} onChange={(e) => setFormData({ ...formData, yearsOfExperience: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{t('specialtyCrops')}</label>
                    <input type="text" className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition" placeholder={t('specialtyCropsPlaceholder')} value={formData.crops} onChange={(e) => setFormData({ ...formData, crops: e.target.value })} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('availability')}</label>
                  <select className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition bg-white" value={formData.availability} onChange={(e) => setFormData({ ...formData, availability: e.target.value })}>
                    <option value="Full-time">{t('fullTime')}</option>
                    <option value="Part-time">{t('partTime')}</option>
                    <option value="Seasonal">{t('seasonal')}</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('experienceLevel')}</label>
                  <select className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition bg-white" value={formData.experienceLevel} onChange={(e) => setFormData({ ...formData, experienceLevel: e.target.value })}>
                    <option value="Beginner">{t('beginner')}</option>
                    <option value="Intermediate">{t('intermediate')}</option>
                    <option value="Experienced">{t('experienced')}</option>
                    <option value="Expert">{t('expert')}</option>
                  </select>
                </div>
                <div>
                  <input type="text" className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition" placeholder={t('certificationPlaceholder')} value={formData.certifications} onChange={(e) => setFormData({ ...formData, certifications: e.target.value })} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('expectedRate')}</label>
                  <input type="text" className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition" placeholder={t('expectedRatePlaceholder')} value={formData.expectedRate} onChange={(e) => setFormData({ ...formData, expectedRate: e.target.value })} />
                </div>
              </div>
            )}

            <div className="pt-6 border-t border-gray-100">
              <button type="submit" className="w-full bg-primary-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-primary-700 transition shadow-lg hover:shadow-primary-500/25">
                {t('createProfile')}
              </button>
              <p className="text-center text-sm text-gray-500 mt-4">{t('termsAgreement')}</p>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default function CreateProfile() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div></div>}>
      <CreateProfileContent />
    </Suspense>
  )
}
