import { Link } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext'

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-[#17130f] text-white pt-16 pb-8">
      <div className="container-main grid md:grid-cols-3 gap-10 pb-12">
        <div>
          <Link to="/" className="text-3xl tracking-[.2em] font-serif">
            NOIRÉ.
          </Link>
          <p className="text-white/50 text-sm mt-5 leading-7 max-w-xs">
            {t('footerText')}
          </p>
        </div>

        <div>
          <h3 className="gold-text tracking-widest text-xs mb-5">EXPLORE</h3>
          <div className="flex flex-col gap-3 text-sm text-white/60">
            <Link to="/shop">{t('shop')}</Link>
            <Link to="/about">{t('about')}</Link>
            <Link to="/contact">{t('contact')}</Link>
          </div>
        </div>

        <div>
          <h3 className="gold-text tracking-widest text-xs mb-5">FOLLOW US</h3>
          <div className="flex gap-5 items-center text-sm">
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer">
              Facebook
            </a>
          </div>
        </div>
      </div>

      <div className="container-main border-t border-white/10 pt-6 text-xs text-white/40 flex flex-wrap justify-between gap-3">
        <span>© {new Date().getFullYear()} NOIRÉ. {t('rights')}</span>
        <span>Crafted with elegance.</span>
      </div>
    </footer>
  )
}
