import carouselOne from '../assets/images/hero/Carousel 1.webp';
import carouselTwo from '../assets/images/hero/Carousel 2.webp';
import carouselThree from '../assets/images/hero/Carousel 3.webp';
import quiet from '../assets/images/products/Img1.webp';
import quietHover from '../assets/images/products/Hover 1.webp';
import switchTwo from '../assets/images/products/img2.webp';
import switchHover from '../assets/images/products/hover 2.webp';
import experience from '../assets/images/products/img 3.webp';
import experienceHover from '../assets/images/products/hover 3.webp';
import dream from '../assets/images/products/img 4.webp';
import dreamHover from '../assets/images/products/hover 4.webp';
import engageKids from '../assets/images/products/img 5.webp';
import engageKidsHover from '../assets/images/products/hover 5.webp';
import latestSwitch from '../assets/images/products/new1.webp';
import latestDream from '../assets/images/products/new2.webp';
import cardOne from '../assets/images/sections/card1.webp';
import cardTwo from '../assets/images/sections/card2.webp';
import cardThree from '../assets/images/sections/card3.webp';
import cardFour from '../assets/images/sections/card4.webp';
import cardFive from '../assets/images/sections/card5.webp';
import crimgOne from '../assets/images/sections/crimg.webp';
import crimgTwo from '../assets/images/sections/crimg2.webp';
import crimgThree from '../assets/images/sections/crimg3.avif';
import crimgFour from '../assets/images/sections/crimg4.webp';
import crimgFive from '../assets/images/sections/crimg5.webp';

export const heroAssets = [carouselOne, carouselTwo, carouselThree];
export const productAssets = {
  quiet: { image: quiet, hoverImage: quietHover, gallery: [quiet, quietHover] },
  switch: { image: switchTwo, hoverImage: switchHover, gallery: [switchTwo, switchHover] },
  experience: { image: experience, hoverImage: experienceHover, gallery: [experience, experienceHover] },
  dream: { image: dream, hoverImage: dreamHover, gallery: [dream, dreamHover] },
  engageKids: { image: engageKids, hoverImage: engageKidsHover, gallery: [engageKids, engageKidsHover] },
  latestSwitch,
  latestDream,
};
export const discoveryImages = [cardOne, cardTwo, cardThree, cardFour, cardFive];
export const useCaseImages = [crimgOne, crimgTwo, crimgThree, crimgFour, crimgFive];
