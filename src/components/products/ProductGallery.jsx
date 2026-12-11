export default function ProductGallery({ product }) {
  return <div className="bg-[#f0ece6] aspect-[4/5] overflow-hidden"><img src={product.image} alt={product.name} className="w-full h-full object-cover" /></div>
}
