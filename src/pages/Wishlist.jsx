import { useWishlist } from '../context/WishlistContext'
import { useLanguage } from '../context/LanguageContext'
import ProductGrid from '../components/products/ProductGrid'

export default function Wishlist() {
  const { items } = useWishlist()
  const { t } = useLanguage()
  return <section className="container-main section-padding min-h-[55vh]"><h1 className="font-serif text-4xl mb-10">{t('wishlist')}</h1>{items.length ? <ProductGrid products={items}/> : <p className="text-[#81786f]">{t('empty')}</p>}</section>
}
