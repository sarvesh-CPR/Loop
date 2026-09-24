import { Link } from 'react-router-dom'
import { Sparkles, X } from 'lucide-react'
import { useUiStore } from '../../store/uiStore'

export default function MobileMenu() {
  const closeMobile = useUiStore((state) => state.closeMobile)
  return <aside className="mobile-menu">
    <button className="icon-btn close-menu" aria-label="Close navigation menu" onClick={closeMobile}><X /></button>
    <div className="logo">hushly<span>.</span></div>
    <nav>{[['/shop', 'Shop all'], ['/bundles', 'Bundles'], ['/best-sellers', 'Best sellers'], ['/quiz', 'Find your ritual'], ['/faq', 'FAQs'], ['/help', 'Contact us']].map(([to, label]) => <Link key={to} to={to} onClick={closeMobile}>{label}{label === 'Find your ritual' && <Sparkles size={16} />}</Link>)}</nav>
  </aside>
}
