export default function Button({ children, onClick, className = '', type = 'button' }) {
  return (
    <button type={type} onClick={onClick}
      className={`gold-button text-xs tracking-[.15em] font-semibold ${className}`}>
      {children}
    </button>
  )
}
