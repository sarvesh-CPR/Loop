import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionHeader from '../ui/SectionHeader';
import { discoveryImages } from '../../data/assets';
const cards = [
  ['Quiet 2', 'Sleep, deep focus and calmer commutes.', 'Ultra-comfy earplugs for getting in your bubble.', '/product/quiet-2', 'New'],
  ['Experience 2 Plus', 'Concerts, festivals and live events.', 'Keep the detail in every note while softening the edge.', '/product/experience-2-plus', 'For music'],
  ['Switch 2', 'One pair for changing days.', 'Three modes of adjustable relief for every setting.', '/product/switch-2', 'Best seller'],
  ['Dream', 'Softer nights and better rest.', 'A low-profile, sleep-ready fit made for winding down.', '/product/dream', 'Sleep'],
  ['Engage Kids 2', 'Busy little worlds, made gentler.', 'Comfort for noise-sensitive moments without losing connection.', '/product/engage-kids-2', 'For kids'],
];
export default function ProductDiscovery() {
  return <section className="section discovery-section"><SectionHeader eyebrow="Control how your life sounds" title="Find your perfect pair." copy="Purpose-built comfort for the moments you want to keep feeling." /><div className="discovery-grid">{cards.map(([name, useCase, copy, href, label], i) => <Link to={href} className="discovery-card" key={name}><div className="discovery-image"><img src={discoveryImages[i]} alt="" /></div><div><span className="eyebrow">{label}</span><h3>{name}</h3><p className="discovery-use">{useCase}</p><p>{copy}</p><span className="text-link">Shop {name} <ArrowRight size={15} /></span></div></Link>)}</div></section>
}
