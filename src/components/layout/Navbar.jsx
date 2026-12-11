import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, ShoppingBag, Heart } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'

export default function Navbar() {
  const { language, setLanguage, t } = useLanguage()
  const { count } = useCart()
  const { items } = useWishlist()
  const [open, setOpen] = useState(false)

  const links = [
    ['/', 'home'], ['/shop', 'shop'], ['/categories', 'collections'],
    ['/about', 'about'], ['/contact', 'contact']
  ]

  return (
    <header className="bg-[#faf8f5] sticky top-0 z-40 border-b border-black/5">
      <div className="container-main h-20 flex items-center justify-between gap-5">
        <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
        <Link to="/" className="text-3xl tracking-[.2em] font-serif font-semibold">NOIRÉ<span className="gold-text">.</span></Link>
        <nav className="hidden lg:flex items-center gap-9">
          {links.map(([path, key]) => <NavLink key={path} to={path} className={({isActive}) => `text-xs tracking-widest ${isActive ? 'gold-text' : 'text-[#51483f] hover:text-[#b18a52]'}`}>{t(key)}</NavLink>)}
        </nav>
        <div className="flex items-center gap-4">
          <button onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')} className="text-xs border border-[#d8cdbd] px-3 py-2">{language === 'en' ? 'عربي' : 'EN'}</button>
          <Link to="/wishlist" className="relative"><Heart size={19}/>{items.length > 0 && <span className="absolute -top-2 -end-2 bg-[#b18a52] text-white text-[9px] rounded-full w-4 h-4 grid place-items-center">{items.length}</span>}</Link>
          <Link to="/cart" className="relative"><ShoppingBag size={19}/><span className="absolute -top-2 -end-2 bg-[#b18a52] text-white text-[9px] rounded-full w-4 h-4 grid place-items-center">{count}</span></Link>
        </div>
      </div>
      {open && <nav className="lg:hidden bg-white border-t p-5 flex flex-col gap-5">{links.map(([path,key]) => <Link onClick={() => setOpen(false)} key={path} to={path}>{t(key)}</Link>)}</nav>}
    </header>
  )
}
