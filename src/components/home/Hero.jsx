import { Link } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext'

export default function Hero() {
  const { t } = useLanguage()
  return (
    <section className="relative min-h-[650px] md:min-h-[720px] bg-[#17130f] text-white flex items-center overflow-hidden">
      <img src="https://images.unsplash.com/photo-1541643600914-78b084683601?w=1800"
        alt="Luxury perfume" className="absolute inset-0 w-full h-full object-cover opacity-45" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#17130f] via-[#17130f]/65 to-transparent" />
      <div className="container-main relative z-10 py-28 animate-fade-up">
        <p className="gold-text text-xs tracking-[.3em] mb-7">{t('heroEyebrow')}</p>
        <h1 className="font-serif text-5xl sm:text-6xl md:text-8xl leading-[1.1] max-w-3xl">{t('heroTitle')}</h1>
        <p className="text-white/65 max-w-md leading-8 mt-7 mb-10">{t('heroText')}</p>
        <Link to="/shop" className="inline-block gold-button text-xs tracking-[.18em]">{t('discover')}</Link>
      </div>
      <div className="absolute bottom-10 end-10 hidden md:block text-white/50 text-[10px] tracking-[.3em] [writing-mode:vertical-rl]">NOIRÉ — THE ART OF PERFUME</div>
    </section>
  )
}
