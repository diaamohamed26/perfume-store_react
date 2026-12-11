import { useParams, Link } from 'react-router-dom'
import { products } from '../data/products'
import ProductGallery from '../components/products/ProductGallery'
import Button from '../components/common/Button'
import { useCart } from '../context/CartContext'
import { useLanguage } from '../context/LanguageContext'
import { formatPrice } from '../utils/formatPrice'
import NotFound from './NotFound'

export default function ProductDetails() {
  const { id } = useParams()
  const product = products.find(p => p.id === Number(id))
  const { addToCart } = useCart()
  const { language, t } = useLanguage()
  if (!product) return <NotFound />
  return <section className="container-main section-padding grid md:grid-cols-2 gap-12 items-center">
    <ProductGallery product={product}/>
    <div><p className="gold-text text-xs tracking-widest mb-5">{product.brand}</p><h1 className="font-serif text-4xl md:text-5xl mb-5">{language === 'ar' ? product.nameAr : product.name}</h1><p className="text-[#b18a52] mb-6">★ {product.rating} / 5</p><p className="text-2xl font-semibold mb-7">{formatPrice(product.price, language)}</p><p className="text-[#81786f] leading-8 mb-9">{language === 'ar' ? product.descriptionAr : product.description}</p><Button onClick={() => addToCart(product)}>{t('add')}</Button><p className="mt-8 text-xs text-[#81786f]">NOIRÉ — {t('productDetails')}</p><Link to="/shop" className="block mt-8 text-sm underline">{t('continue')}</Link></div>
  </section>
}
