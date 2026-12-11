import { Link } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext'

export default function PromotionalBanner() {
  const { t } = useLanguage()
  return <section className="relative bg-[#211a14] text-white py-24 overflow-hidden">
    <img src="https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=1500" alt="" className="absolute inset-0 w-full h-full object-cover opacity-20" />
    <div className="container-main relative text-center"><p className="gold-text tracking-[.3em] text-xs mb-5">{t('story')}</p><h2 className="font-serif text-4xl md:text-6xl max-w-3xl mx-auto">{t('storyTitle')}</h2><p className="max-w-2xl mx-auto text-white/60 leading-8 mt-6 mb-8">{t('storyText')}</p><Link to="/about" className="inline-block gold-button text-xs tracking-widest">{t('learn')}</Link></div>
  </section>
}
