import { products } from '../../data/products'
import ProductGrid from '../products/ProductGrid'
import SectionTitle from '../common/SectionTitle'
import { useLanguage } from '../../context/LanguageContext'

export default function BestSellers() {
  const { t } = useLanguage()
  return <section className="section-padding container-main"><SectionTitle eyebrow={t('best')} title={t('bestTitle')} /><ProductGrid products={products.slice(2,6)} /></section>
}
