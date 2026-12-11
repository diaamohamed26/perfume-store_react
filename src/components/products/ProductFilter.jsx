export default function ProductFilter({ value, onChange, categories, language }) {
  return (
    <select value={value} onChange={e => onChange(e.target.value)}
      className="border border-[#ddd5ca] bg-transparent px-4 py-3 text-sm outline-none">
      <option value="all">{language === 'ar' ? 'جميع العطور' : 'All fragrances'}</option>
      {categories.map(category => <option key={category.id} value={category.id}>{language === 'ar' ? category.nameAr : category.name}</option>)}
    </select>
  )
}
