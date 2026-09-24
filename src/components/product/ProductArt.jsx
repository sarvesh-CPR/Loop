export default function ProductArt({ product, large = false, image, alt }) {
  const src = image || product.image;
  if (src) {
    return <div className={`product-art image-art ${large ? 'product-art-large' : ''}`}>
      <img src={src} alt={alt || product.name} />
    </div>;
  }
  return <div className={`product-art ${large ? 'product-art-large' : ''}`} style={{ '--art': product.color || '#d8c5ae' }}>
    <span className="art-shape art-shape-one" /><span className="art-shape art-shape-two" />
    <div className="art-label"><small>HUSHLY</small><strong>{product.name.split(' ')[0]}</strong><span>everyday care</span></div>
  </div>;
}