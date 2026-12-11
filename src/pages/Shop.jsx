import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import { products } from '../data/products'
import { categories } from '../data/categories'
import ProductGrid from '../components/products/ProductGrid'
import ProductFilter from '../components/products/ProductFilter'
import { useLanguage } from '../context/LanguageContext'

export default function Shop() {
  const { language, t } = useLanguage()
  const [params] = useSearchParams()
  const [category, setCategory] = useState(params.get('category') || 'all')
  const [search, setSearch] = useState('')
  const filtered = useMemo(() => products.filter(p =>
    (category === 'all' || p.category === category) &&
    `${p.name} ${p.nameAr}`.toLowerCase().includes(search.toLowerCase())
  ), [category, search])

  return <section className="container-main section-padding">
    <div className="text-center mb-14"><p className="gold-text text-xs tracking-[.2em] mb-4">NOIRÉ COLLECTION</p><h1 className="font-serif text-4xl md:text-6xl">{t('shopTitle')}</h1></div>
    <div className="flex flex-col sm:flex-row gap-4 justify-between mb-10">
      <div className="flex items-center gap-3 border border-[#ddd5ca] px-4"><Search size={17}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder={t('search')} className="py-3 bg-transparent outline-none text-sm w-full" /></div>
      <ProductFilter value={category} onChange={setCategory} categories={categories} language={language}/>
    </div>
    <ProductGrid products={filtered}/>
  </section>
}
