import { useState } from 'react'
import { useLanguage } from '../../context/LanguageContext'

export default function Newsletter() {
  const { t } = useLanguage()
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  return <section className="bg-[#f0ece6] py-20"><div className="container-main text-center max-w-2xl"><p className="gold-text tracking-[.2em] text-xs mb-4">{t('newsletter')}</p><p className="text-[#81786f] mb-8">{t('newsletterText')}</p><form onSubmit={e => {e.preventDefault(); if(email.includes('@')) setDone(true)}} className="flex flex-col sm:flex-row gap-2"><input type="email" required value={email} onChange={e=>setEmail(e.target.value)} placeholder={t('email')} className="flex-1 bg-white px-5 py-4 outline-none text-sm min-w-0" /><button className="gold-button text-xs tracking-widest">{t('subscribe')}</button></form>{done && <p className="text-green-700 mt-4 text-sm">Thank you for subscribing!</p>}</div></section>
}
