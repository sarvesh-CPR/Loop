import { Link } from 'react-router-dom';
import { useCaseImages } from '../../data/assets';
import SectionHeader from '../ui/SectionHeader';
const cards=[['Sleep better','Quiet moments for rest','/shop?category=Sleep'],['Focus deeper','Make space to concentrate','/shop?category=Focus'],['Feel less overwhelmed','Gentle relief for busy spaces','/shop?category=Calm'],['Enjoy every note','Stay connected at events','/shop?category=Energy'],['For little ears','Comfort for kids','/product/engage-kids-2']];
export default function UseCaseCarousel(){return <section className="usecase-photo-section section"><SectionHeader eyebrow="Made for real life" title="How people use Hushly." copy="Choose the moment you want to make a little more yours."/><div className="usecase-photo-grid">{cards.map(([title,copy,href],i)=><Link to={href} key={title}><img src={useCaseImages[i]} alt=""/><span><strong>{title}</strong><small>{copy}</small></span></Link>)}</div></section>}
