export default function Modal({ open, onClose, children }) {
  if (!open) return null
  return (
    <div onClick={onClose} className="fixed inset-0 z-50 bg-black/60 grid place-items-center p-5">
      <div onClick={(e) => e.stopPropagation()} className="bg-white p-8 max-w-lg w-full relative">
        <button onClick={onClose} className="absolute top-3 end-4 text-2xl">×</button>
        {children}
      </div>
    </div>
  )
}
