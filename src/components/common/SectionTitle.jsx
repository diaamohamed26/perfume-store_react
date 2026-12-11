export default function SectionTitle({ eyebrow, title, description, light = false }) {
  return (
    <div className="text-center max-w-2xl mx-auto mb-12">
      <p className="gold-text text-xs tracking-[.25em] font-semibold mb-4">{eyebrow}</p>
      <h2 className={`text-3xl md:text-5xl font-serif mb-4 ${light ? 'text-white' : 'text-[#211b16]'}`}>{title}</h2>
      {description && <p className={light ? 'text-white/60' : 'text-[#81786f]'}>{description}</p>}
    </div>
  )
}
