import { useTranslations } from 'next-intl'
import { setRequestLocale } from 'next-intl/server'
import { Link } from '@/i18n/navigation'

export default function Home({ params: { locale } }: { params: { locale: string } }) {
  setRequestLocale(locale)
  const t = useTranslations('Index')

  const features = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      color: 'from-emerald-400 to-primary-600',
      bg: 'bg-emerald-50',
      titleKey: 'feature1Title' as const,
      descKey: 'feature1Desc' as const,
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
        </svg>
      ),
      color: 'from-amber-400 to-orange-500',
      bg: 'bg-amber-50',
      titleKey: 'feature2Title' as const,
      descKey: 'feature2Desc' as const,
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      color: 'from-blue-400 to-indigo-600',
      bg: 'bg-blue-50',
      titleKey: 'feature3Title' as const,
      descKey: 'feature3Desc' as const,
    },
  ]

  const steps = [
    { step: '01', titleKey: 'step1Title' as const, descKey: 'step1Desc' as const, ctaKey: 'step1Cta' as const, href: '/profile/create', align: 'left' },
    { step: '02', titleKey: 'step2Title' as const, descKey: 'step2Desc' as const, ctaKey: 'step2Cta' as const, href: '/listings/lands', align: 'right' },
    { step: '03', titleKey: 'step3Title' as const, descKey: 'step3Desc' as const, ctaKey: 'step3Cta' as const, href: '/listings/farmers', align: 'left' },
  ]

  const exploreCards = [
    { href: '/listings/lands', img: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=800&q=80', tagKey: 'card1Tag' as const, titleKey: 'card1Title' as const, descKey: 'card1Desc' as const, ctaKey: 'card1Cta' as const },
    { href: '/listings/farmers', img: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=800&q=80', tagKey: 'card2Tag' as const, titleKey: 'card2Title' as const, descKey: 'card2Desc' as const, ctaKey: 'card2Cta' as const },
    { href: '/store', img: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?auto=format&fit=crop&w=800&q=80', tagKey: 'card3Tag' as const, titleKey: 'card3Title' as const, descKey: 'card3Desc' as const, ctaKey: 'card3Cta' as const },
  ]

  return (
    <div className="flex flex-col overflow-x-hidden">

      {/* ─── HERO ────────────────────────────────────────────────── */}
      <section className="relative min-h-[92vh] flex items-center bg-primary-950 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
            alt="Golden wheat field"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-950 via-primary-950/70 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-primary-950 to-transparent" />
        </div>
        <div className="absolute -top-24 -right-24 w-[500px] h-[500px] rounded-full bg-primary-800/20 blur-3xl z-0" />
        <div className="absolute bottom-0 left-1/3 w-[300px] h-[300px] rounded-full bg-accent-500/10 blur-3xl z-0" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 w-full">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-primary-300 text-xs font-semibold px-4 py-2 rounded-full mb-8 tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-primary-400 animate-pulse inline-block" />
              {t('eyebrow')}
            </div>

            <h1 className="text-5xl md:text-7xl font-black text-white leading-[1.05] tracking-tight mb-6">
              {t('heroHeadline1')}<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-300 to-accent-500">
                {t('heroHeadline2')}
              </span>
            </h1>

            <p className="text-lg md:text-xl text-primary-200 mb-10 leading-relaxed max-w-xl">
              {t('heroSubtitle')}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/listings/lands"
                className="group inline-flex items-center justify-center gap-2 bg-primary-500 text-white px-8 py-4 rounded-2xl font-bold text-base hover:bg-primary-400 transition-all duration-300 shadow-lg shadow-primary-900/50"
              >
                {t('exploreListings')}
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href="/profile/create"
                className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-2xl font-bold text-base border border-white/20 hover:bg-white/20 transition-all duration-300"
              >
                {t('createProfile')}
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-6 mt-12 pt-8 border-t border-white/10">
              {(['trustVerified', 'trustDirect', 'trustMultilingual'] as const).map((key) => (
                <div key={key} className="flex items-center gap-2 text-primary-300 text-sm font-medium">
                  <span className="w-5 h-5 rounded-full bg-primary-600/50 flex items-center justify-center text-xs text-primary-300">✓</span>
                  {t(key)}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 z-10">
          <svg viewBox="0 0 1440 64" preserveAspectRatio="none" className="w-full h-12 md:h-16 fill-white">
            <path d="M0,64 C360,0 1080,0 1440,64 L1440,64 L0,64 Z" />
          </svg>
        </div>
      </section>

      {/* ─── STATS STRIP ─────────────────────────────────────────── */}
      <section className="bg-white py-10 border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {([
              { valueKey: 'stat1Value', labelKey: 'stat1Label' },
              { valueKey: 'stat2Value', labelKey: 'stat2Label' },
              { valueKey: 'stat3Value', labelKey: 'stat3Label' },
              { valueKey: 'stat4Value', labelKey: 'stat4Label' },
            ] as const).map(({ valueKey, labelKey }) => (
              <div key={labelKey} className="group">
                <p className="text-3xl md:text-4xl font-black text-primary-600 mb-1 group-hover:scale-105 transition-transform duration-300">{t(valueKey)}</p>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{t(labelKey)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FEATURES ────────────────────────────────────────────── */}
      <section className="bg-white py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs font-bold text-primary-600 uppercase tracking-widest">{t('whyEyebrow')}</span>
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 mt-3 mb-4 leading-tight">
              {t('whyHeadline')}
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">{t('whySubtitle')}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {features.map((feature) => (
              <div
                key={feature.titleKey}
                className="group relative bg-white rounded-3xl p-8 border border-gray-100 hover:border-gray-200 hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                <div className={`absolute -top-12 -right-12 w-32 h-32 rounded-full bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 blur-2xl transition-opacity duration-500`} />
                <div className={`w-12 h-12 ${feature.bg} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <span className="text-primary-600">{feature.icon}</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{t(feature.titleKey)}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{t(feature.descKey)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ────────────────────────────────────────── */}
      <section className="bg-gray-50 py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs font-bold text-primary-600 uppercase tracking-widest">{t('stepsEyebrow')}</span>
            <h2 className="text-3xl md:text-5xl font-black text-gray-900 mt-3 mb-4">
              {t('stepsHeadline')}
            </h2>
          </div>

          <div className="relative">
            <div className="hidden md:block absolute left-1/2 top-8 bottom-8 w-px bg-gray-200 -translate-x-1/2" />
            <div className="space-y-12">
              {steps.map((item) => (
                <div
                  key={item.step}
                  className={`relative flex flex-col md:flex-row items-center gap-8 ${item.align === 'right' ? 'md:flex-row-reverse' : ''}`}
                >
                  <div className="flex-shrink-0 w-16 h-16 rounded-full bg-primary-600 text-white flex items-center justify-center font-black text-lg shadow-lg shadow-primary-200 z-10">
                    {item.step}
                  </div>
                  <div className="flex-1 bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{t(item.titleKey)}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed mb-5">{t(item.descKey)}</p>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 hover:text-primary-700 transition-colors group"
                    >
                      {t(item.ctaKey)}
                      <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── EXPLORE CARDS ───────────────────────────────────────── */}
      <section className="bg-white py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-xs font-bold text-primary-600 uppercase tracking-widest">{t('exploreEyebrow')}</span>
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 mt-3">
              {t('exploreHeadline')}
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {exploreCards.map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className="group block relative rounded-3xl overflow-hidden aspect-[4/5] shadow-sm hover:shadow-2xl transition-all duration-500"
              >
                <img
                  src={card.img}
                  alt={t(card.titleKey)}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-900/40 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-between p-7">
                  <span className="self-start bg-white/90 backdrop-blur-sm text-primary-700 text-xs font-bold px-3 py-1.5 rounded-full">
                    {t(card.tagKey)}
                  </span>
                  <div>
                    <h3 className="text-2xl font-black text-white mb-2">{t(card.titleKey)}</h3>
                    <p className="text-white/70 text-sm leading-relaxed mb-4">{t(card.descKey)}</p>
                    <span className="text-primary-300 text-sm font-bold group-hover:text-white transition-colors duration-300">
                      {t(card.ctaKey)}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA BANNER ──────────────────────────────────────────── */}
      <section className="relative bg-primary-900 py-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-700 rounded-full blur-3xl opacity-30 -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent-500/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />
        <div
          className="absolute inset-0 opacity-5"
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }}
        />
        <div className="relative max-w-3xl mx-auto text-center">
          <span className="text-xs font-bold text-primary-400 uppercase tracking-widest block mb-4">{t('ctaEyebrow')}</span>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight">
            {t('ctaHeadline1')}<br />{t('ctaHeadline2')}
          </h2>
          <p className="text-xl text-primary-200 mb-12 max-w-xl mx-auto">
            {t('ctaSubtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/profile/create?type=landowner"
              className="bg-white text-primary-900 px-8 py-4 rounded-2xl font-bold text-base hover:bg-primary-50 transition-all duration-300 shadow-lg"
            >
              {t('ctaLandowner')}
            </Link>
            <Link
              href="/profile/create?type=farmer"
              className="bg-primary-600 text-white px-8 py-4 rounded-2xl font-bold text-base border border-primary-500 hover:bg-primary-500 transition-all duration-300 shadow-lg"
            >
              {t('ctaFarmer')}
            </Link>
          </div>
        </div>
      </section>

    </div>
  )
}
