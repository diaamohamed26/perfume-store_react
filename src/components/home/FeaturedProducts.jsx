import { products } from '../../data/products'
import ProductGrid from '../products/ProductGrid'
import SectionTitle from '../common/SectionTitle'
import { useLanguage } from '../../context/LanguageContext'

export default function FeaturedProducts() {
  const { t } = useLanguage()
  return <section className="section-padding container-main"><SectionTitle eyebrow={t('featured')} title={t('featuredTitle')} description={t('featuredText')} /><ProductGrid products={products.slice(0,4)} /></section>
}
