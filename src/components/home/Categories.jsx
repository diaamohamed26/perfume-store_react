import { Link } from 'react-router-dom'
import { categories } from '../../data/categories'
import SectionTitle from '../common/SectionTitle'
import { useLanguage } from '../../context/LanguageContext'

export default function Categories() {
  const { language, t } = useLanguage()
  return (
    <section className="bg-[#f0ece6] section-padding">
      <div className="container-main"><SectionTitle eyebrow={t('categories')} title={t('categoriesTitle')} />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map(category => <Link to={`/shop?category=${category.id}`} key={category.id} className="group relative aspect-[3/4] overflow-hidden bg-[#ddd]">
            <img src={category.image} alt={category.name} className="w-full h-full object-cover transition duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
            <h3 className="absolute bottom-6 inset-x-3 text-center text-white text-sm md:text-lg">{language === 'ar' ? category.nameAr : category.name}</h3>
          </Link>)}
        </div>
      </div>
    </section>
  )
}
