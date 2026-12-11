import { Heart, ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../context/LanguageContext'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'
import { formatPrice } from '../../utils/formatPrice'

export default function ProductCard({ product }) {
  const { language, t } = useLanguage()
  const { addToCart } = useCart()
  const { toggleWishlist, isFavorite } = useWishlist()

  return (
    <article className="group">
      <div className="relative bg-[#f0ece6] overflow-hidden aspect-[4/5]">
        <Link to={`/product/${product.id}`}>
          <img src={product.image} alt={product.name}
            className="w-full h-full object-cover transition duration-700 group-hover:scale-105" />
        </Link>
        {product.badge && <span className="absolute top-4 start-4 bg-[#17130f] text-white text-[9px] px-3 py-2 tracking-widest">{product.badge}</span>}
        <button onClick={() => toggleWishlist(product)}
          aria-label="Toggle wishlist"
          className="absolute top-4 end-4 bg-white w-9 h-9 rounded-full grid place-items-center">
          <Heart size={17} fill={isFavorite(product.id) ? '#b18a52' : 'none'} color="#b18a52" />
        </button>
        <button onClick={() => addToCart(product)}
          className="absolute bottom-0 inset-x-0 bg-[#17130f] text-white py-4 text-xs tracking-widest translate-y-full group-hover:translate-y-0 transition flex items-center justify-center gap-2">
          <ShoppingBag size={15} /> {t('add')}
        </button>
      </div>
      <div className="pt-5">
        <p className="text-[10px] tracking-[.18em] text-[#a58a67] mb-2">{product.brand}</p>
        <Link to={`/product/${product.id}`} className="font-medium text-lg">{language === 'ar' ? product.nameAr : product.name}</Link>
        <div className="flex justify-between items-center mt-2">
          <span className="text-sm font-semibold">{formatPrice(product.price, language)}</span>
          <span className="text-xs text-[#b18a52]">★ {product.rating}</span>
        </div>
      </div>
    </article>
  )
}
