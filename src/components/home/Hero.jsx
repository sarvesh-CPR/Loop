import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { heroAssets } from '../../data/assets';

const slides = [
  { kicker: 'Loved by 11 million customers', title: 'Live life at your volume.', copy: 'Lean into everything you love loud with bold, noise-reducing earwear.', cta: 'Find my match', link: '/quiz' },
  { kicker: 'Discover your everyday', title: 'Comfort for every moment.', copy: 'Find your perfect pair for sleep, focus, music and busy spaces.', cta: 'Shop best sellers', link: '/best-sellers' },
  { kicker: 'Made for your world', title: 'Turn down the noise.', copy: 'Thoughtful earwear that helps you stay connected to what matters.', cta: 'Discover all earplugs', link: '/shop' },
];

export default function Hero() {
  const [slide, setSlide] = useState(0);
  const current = slides[0];

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = window.setInterval(() => setSlide((value) => (value + 1) % slides.length), 4200);
    return () => window.clearInterval(timer);
  }, []);

  return <section className="hero" style={{ '--hero-image': `url("${heroAssets[slide]}")` }}>
    <div className="hero-background" aria-hidden="true">
      {heroAssets.map((image, index) => <img className={index === slide ? 'is-active' : ''} key={image} src={image} alt="" />)}
    </div>
    <div className="hero-copy">
      <div className="hero-trust"><span aria-hidden="true">★★★★★</span> Loved by 11 million customers</div>
      <span className="eyebrow">{current.kicker}</span>
      <h1>{current.title}</h1>
      <p>{current.copy}</p>
      <div className="hero-actions">
        <Link to={current.link} className="button button-dark">{current.cta} <ArrowRight size={17} /></Link>
        <Link to="/shop" className="button button-light">Discover all earplugs</Link>
      </div>
    </div>
  </section>;
}
