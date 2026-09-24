import { Link } from 'react-router-dom';
import SectionHeader from '../ui/SectionHeader';
import posterOne from '../../assets/images/lifestyle/vidimg1.jpeg';
import posterTwo from '../../assets/images/lifestyle/vidimg2.jpeg';
import posterThree from '../../assets/images/lifestyle/vidimg3.jpeg';
import posterFour from '../../assets/images/lifestyle/vidimg4.jpeg';
import posterFive from '../../assets/images/lifestyle/vidimg5.jpeg';
import posterSix from '../../assets/images/lifestyle/vidimg6.jpeg';
import posterSeven from '../../assets/images/lifestyle/vidimg7.jpeg';
import posterEight from '../../assets/images/lifestyle/vidimg8.jpeg';
import posterNine from '../../assets/images/lifestyle/vidimg9.jpeg';
import posterTen from '../../assets/images/lifestyle/vidimg10.jpeg';
import posterEleven from '../../assets/images/lifestyle/vidimg11.jpeg';
import posterTwelve from '../../assets/images/lifestyle/vidimg12.jpeg';
import videoOne from '../../assets/videos/lifestyle/vid1.mp4';
import videoTwo from '../../assets/videos/lifestyle/vid2.mp4';
import videoThree from '../../assets/videos/lifestyle/vid3.mp4';
import videoFour from '../../assets/videos/lifestyle/vid4.mp4';
import videoFive from '../../assets/videos/lifestyle/vid5.mp4';
import videoSix from '../../assets/videos/lifestyle/vid6.mp4';
import videoSeven from '../../assets/videos/lifestyle/vid7.mp4';
import videoEight from '../../assets/videos/lifestyle/vid8.mp4';
import videoNine from '../../assets/videos/lifestyle/vid9.mp4';
import videoTen from '../../assets/videos/lifestyle/vid10.mp4';
import videoEleven from '../../assets/videos/lifestyle/vid11.mp4';
import videoTwelve from '../../assets/videos/lifestyle/vid12.mp4';

const lifestyleMedia = [
  [videoOne, posterOne], [videoTwo, posterTwo], [videoThree, posterThree],
  [videoFour, posterFour], [videoFive, posterFive], [videoSix, posterSix],
  [videoSeven, posterSeven], [videoEight, posterEight], [videoNine, posterNine],
  [videoTen, posterTen], [videoEleven, posterEleven], [videoTwelve, posterTwelve],
];

const labels = ['Shop Switch 2', 'Shop Engage Kids 2', 'Shop Dream', 'Shop Quiet 2', 'Shop Dream', 'Shop Experience 2 Plus', 'Shop Switch 2', 'Shop Quiet 2', 'Shop Dream', 'Shop Experience 2 Plus', 'Shop Engage Kids 2', 'Shop Quiet 2'];
const links = ['/product/switch-2', '/product/engage-kids-2', '/product/dream', '/product/quiet-2', '/product/dream', '/product/experience-2-plus'];

export default function LifestyleGallery() {
  return <section className="media-section section">
    <SectionHeader eyebrow="See Hushly in action" title="Life, at your volume." copy="A rolling collection of everyday moments, made to be explored one story at a time." action={<span className="media-scroll-note">Swipe to explore <span aria-hidden="true">→</span></span>} />
    <div className="media-strip" role="region" aria-label="Hushly lifestyle videos">
      {lifestyleMedia.map(([video, poster], index) => <article className="media-card" key={poster}>
        <div className="media-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</div>
        <video src={video} poster={poster} muted playsInline controls preload="none" aria-label={labels[index]} />
        <div className="media-card-copy"><strong>{labels[index]}</strong><small>@hushly.co</small><Link to={links[index % links.length]} className="text-link">Shop now <span aria-hidden="true">→</span></Link></div>
      </article>)}
    </div>
  </section>;
}
