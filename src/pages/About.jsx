import { useLanguage } from '../context/LanguageContext'

export default function About() {
  const { t } = useLanguage()
  return <section className="container-main section-padding"><div className="max-w-3xl mx-auto text-center"><p className="gold-text tracking-widest text-xs mb-5">NOIRÉ — OUR STORY</p><h1 className="font-serif text-5xl md:text-7xl mb-8">{t('aboutTitle')}</h1><img src="https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?w=1400" alt="Perfume collection" className="w-full aspect-video object-cover mb-10"/><p className="text-[#81786f] leading-9 text-lg">{t('storyText')}</p></div></section>
}
