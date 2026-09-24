import { Helmet } from 'react-helmet-async';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import products from '../data/products';
import Hero from '../components/home/Hero';
import BenefitsStrip from '../components/home/BenefitsStrip';
import ProductGrid from '../components/product/ProductGrid';
import SectionHeader from '../components/ui/SectionHeader';
import ShopByNeed from '../components/home/ShopByNeed';
import TrustSection from '../components/home/TrustSection';
import PressMentions from '../components/home/PressMentions';
import LatestDrops from '../components/home/LatestDrops';
import LifestyleGallery from '../components/home/LifestyleGallery';
import ProductDiscovery from '../components/home/ProductDiscovery';
import UseCaseCarousel from '../components/home/UseCaseCarousel';
import Newsletter from '../components/home/Newsletter';
import Testimonials from '../components/home/Testimonials';

export default function Home() {
  return <><Helmet><title>Hushly — Earplugs for every volume of life</title></Helmet><main>
    <Hero />
    <BenefitsStrip />
    <section className="campaign-ribbon"><span>HUSHLY / THE EVERYDAY EDIT</span><strong>Live life at your volume.</strong><Link to="/shop" className="text-link">Discover all earplugs <ArrowRight size={16} /></Link></section>
    <section className="section">
      <SectionHeader eyebrow="Best-selling earplugs" title="Find your everyday favorite." action={<Link to="/shop" className="text-link">Shop all <ArrowRight size={16} /></Link>} />
      <ProductGrid products={products.slice(0, 5)} />
    </section>
    <PressMentions />
    <LatestDrops />
    <LifestyleGallery />
    <TrustSection />
    <ProductDiscovery />
    <UseCaseCarousel />
    <section className="split-banner"><div><span className="eyebrow">Not sure where to start?</span><h2>Find your<br /><em>perfect match.</em></h2><p>Three quick questions. One little moment of clarity.</p><Link to="/quiz" className="button button-light">Find my match <ArrowRight size={17} /></Link></div><div className="sparkle-art"><Sparkles size={100} strokeWidth={1} /></div></section>
    <ShopByNeed />
    <Newsletter />
    <Testimonials />
  </main></>
}