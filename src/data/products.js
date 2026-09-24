import rawProducts from './products.json';
import { productAssets } from './assets';

const products = rawProducts.map((product) => {
  const assets = productAssets[product.asset] || {};
  return { ...product, ...assets, gallery: assets.gallery || [assets.image].filter(Boolean) };
});

export default products;
