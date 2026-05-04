import { useTranslations } from 'next-intl'

export default function AboutPage() {
  const t = useTranslations('About')

  return (
    <div className="max-w-4xl mx-auto px-4 py-16 bg-white dark:bg-gray-900">
      <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">{t('title')}</h1>

      <div className="space-y-6 text-gray-700 dark:text-gray-200">
        <section>
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">{t('missionTitle')}</h2>
          <p className="leading-relaxed">{t('missionText')}</p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">{t('whatWeDoTitle')}</h2>
          <p className="leading-relaxed mb-4">{t('whatWeDoIntro')}</p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>{t('point1')}</li>
            <li>{t('point2')}</li>
            <li>{t('point3')}</li>
            <li>{t('point4')}</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">{t('visionTitle')}</h2>
          <p className="text-lg text-gray-600">{t('visionText')}</p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">{t('joinTitle')}</h2>
          <p className="leading-relaxed">{t('joinText')}</p>
        </section>
      </div>
    </div>
  )
}
