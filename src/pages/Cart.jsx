import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useLanguage } from '../context/LanguageContext'
import { formatPrice } from '../utils/formatPrice'
import Button from '../components/common/Button'

export default function Cart() {
  const { items, removeFromCart, updateQuantity, total } = useCart()
  const { language, t } = useLanguage()
  return <section className="container-main section-padding min-h-[55vh]">
    <h1 className="font-serif text-4xl mb-10">{t('cart')}</h1>
    {!items.length ? <div className="text-center py-16"><p className="text-[#81786f] mb-7">{t('empty')}</p><Link to="/shop" className="gold-button inline-block">{t('continue')}</Link></div> :
      <div className="grid lg:grid-cols-[1fr_320px] gap-12">
        <div className="space-y-6">{items.map(item => <div key={item.id} className="flex gap-5 border-b border-[#e6dfd5] pb-6">
          <img src={item.image} alt={item.name} className="w-24 h-28 object-cover"/>
          <div className="flex-1"><h3 className="font-medium">{language === 'ar' ? item.nameAr : item.name}</h3><p className="mt-2 text-sm">{formatPrice(item.price, language)}</p><div className="flex gap-3 items-center mt-4"><button onClick={()=>updateQuantity(item.id,item.quantity-1)}>-</button><span>{item.quantity}</span><button onClick={()=>updateQuantity(item.id,item.quantity+1)}>+</button><button onClick={()=>removeFromCart(item.id)} className="text-xs underline ms-3">{t('remove')}</button></div></div>
        </div>)}</div>
        <div className="bg-[#f0ece6] p-7 h-fit"><p className="text-xs tracking-widest mb-5">{t('total')}</p><p className="text-2xl font-semibold mb-7">{formatPrice(total, language)}</p><Button className="w-full" onClick={()=>alert(language === 'ar' ? 'سيتم تفعيل الطلب قريباً' : 'Checkout will be available soon')}>{t('checkout')}</Button><p className="text-xs text-[#81786f] mt-5">Frontend demo — no payment processing.</p></div>
      </div>}
  </section>
}
