import ProductCard from './ProductCard'

export default function ProductGrid({ products }) {
  if (!products.length) return <p className="text-center py-16 text-[#81786f]">No products found.</p>
  return <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12">{products.map(product => <ProductCard key={product.id} product={product} />)}</div>
}
