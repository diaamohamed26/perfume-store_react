import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'

export default function Contact() {
  const { t } = useLanguage()
  const [sent, setSent] = useState(false)
  return <section className="container-main section-padding max-w-2xl"><p className="gold-text text-xs tracking-widest mb-4 text-center">WE ARE HERE FOR YOU</p><h1 className="font-serif text-5xl text-center mb-12">{t('contactTitle')}</h1><form onSubmit={e=>{e.preventDefault();setSent(true)}} className="space-y-5"><input required placeholder={t('name')} className="w-full border border-[#ddd5ca] bg-white p-4 outline-none"/><input required type="email" placeholder={t('email')} className="w-full border border-[#ddd5ca] bg-white p-4 outline-none"/><textarea required rows="6" placeholder={t('message')} className="w-full border border-[#ddd5ca] bg-white p-4 outline-none resize-y"/><button className="gold-button w-full">{t('send')}</button></form>{sent && <p className="text-green-700 text-center mt-5">Thank you! Your message has been recorded in this demo.</p>}</section>
}
