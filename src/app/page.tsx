import { useTranslations } from 'next-intl'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function LandingPage() {
  const t = useTranslations()

  return (
    <div className="min-h-screen bg-gradient-to-br from-brand-blue-900 via-brand-blue-800 to-brand-blue-700">
      {/* Header */}
      <header className="flex justify-between items-center p-4 md:p-6">
        <div className="text-white text-xl md:text-2xl font-bold">
          {t('common.appName')}
        </div>
        <Link href="/login">
          <Button
            variant="outline"
            className="border-white/20 text-white hover:bg-white/10"
          >
            {t('common.login')}
          </Button>
        </Link>
      </header>

      {/* Hero Section */}
      <section className="text-center px-4 py-12 md:py-20">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            {t('landing.heroTitle')}
          </h1>
          <div className="text-4xl md:text-6xl font-bold text-brand-orange-500 mb-6">
            {t('landing.heroAccent')}
          </div>
          <p className="text-xl md:text-2xl text-brand-blue-100 mb-8 max-w-2xl mx-auto">
            {t('landing.heroSubtitle')}
          </p>

          <Link href="/templates">
            <Button
              size="lg"
              className="bg-gradient-to-r from-brand-orange-600 to-brand-orange-500 hover:from-brand-orange-700 hover:to-brand-orange-600 text-white font-semibold px-8 py-4 text-lg rounded-xl shadow-lg"
            >
              {t('common.tryNowFree')}
            </Button>
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <section className="px-4 pb-12">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-3 gap-8 text-center text-white">
            <div className="space-y-2">
              <div className="text-3xl md:text-4xl font-bold">
                {t('landing.stat1')}
              </div>
              <div className="text-sm md:text-base text-brand-blue-200">
                {t('landing.stat1Label')}
              </div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl md:text-4xl font-bold">
                {t('landing.stat2')}
              </div>
              <div className="text-sm md:text-base text-brand-blue-200">
                {t('landing.stat2Label')}
              </div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl md:text-4xl font-bold">
                {t('landing.stat3')}
              </div>
              <div className="text-sm md:text-base text-brand-blue-200">
                {t('landing.stat3Label')}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Browse Templates Section */}
      <section className="px-4 pb-12">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-lg text-brand-blue-100 mb-8">
            {t('landing.browseBelow')}
          </p>

          <div className="glass-card p-6">
            <h3 className="text-xl font-semibold text-white mb-6">
              Template Gallery Preview
            </h3>

            {/* Placeholder template grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {Array.from({ length: 8 }, (_, i) => (
                <Link
                  key={i}
                  href="/templates"
                  className="group relative overflow-hidden rounded-lg bg-gradient-to-br from-brand-blue-600 to-brand-orange-600 aspect-[3/4]"
                >
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                  <div className="absolute bottom-2 left-2 right-2">
                    <div className="text-white text-xs font-medium">
                      Template {i + 1}
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-6 text-center">
              <Link href="/templates">
                <Button
                  variant="outline"
                  className="border-white/20 text-white hover:bg-white/10"
                >
                  View All Templates
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="px-4 pb-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-white text-center mb-12">
            {t('landing.howItWorks')}
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '1',
                title: t('landing.step1'),
                desc: t('landing.step1Desc'),
              },
              {
                step: '2',
                title: t('landing.step2'),
                desc: t('landing.step2Desc'),
              },
              {
                step: '3',
                title: t('landing.step3'),
                desc: t('landing.step3Desc'),
              },
            ].map((step) => (
              <div key={step.step} className="glass-card text-center h-full">
                <div className="w-12 h-12 bg-brand-orange-600 text-white rounded-full flex items-center justify-center font-bold text-xl mx-auto mb-4">
                  {step.step}
                </div>
                <h3 className="text-lg font-semibold text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-brand-blue-200 text-sm">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center text-brand-blue-200 pb-8 px-4">
        <div className="space-y-4">
          <div className="text-lg font-semibold text-white">
            {t('common.appName')}
          </div>
          <div className="flex justify-center space-x-6 text-sm">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-white transition-colors">
              About
            </a>
          </div>
          <div className="text-xs">
            © 2026 AI Banner. Made with ❤️ for India.
          </div>
        </div>
      </footer>
    </div>
  )
}