import { useLanguage } from '../../context/LanguageContext'

export default function AnnouncementBar() {
  const { t } = useLanguage()
  return <div className="bg-[#17130f] text-white text-center text-[10px] tracking-[.13em] py-3 px-3">{t('announcement')}</div>
}
