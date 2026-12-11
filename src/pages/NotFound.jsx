import { Link } from 'react-router-dom'
export default function NotFound() {
  return <section className="min-h-[60vh] grid place-items-center text-center"><div><p className="gold-text tracking-widest text-sm">404</p><h1 className="font-serif text-5xl my-5">Page Not Found</h1><Link to="/" className="gold-button inline-block">BACK HOME</Link></div></section>
}
