const ResponsivePicture = ({
  asset,
  alt,
  sizes,
  className = '',
  pictureClassName = 'block w-full h-full',
  style,
  loading = 'lazy',
  decoding = 'async',
  fetchPriority,
}) => (
  <picture className={pictureClassName}>
    <source type="image/avif" srcSet={asset.avifSrcSet} sizes={sizes} />
    <source type="image/webp" srcSet={asset.webpSrcSet} sizes={sizes} />
    <img
      src={asset.fallback}
      alt={alt}
      width={asset.width}
      height={asset.height}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      className={className}
      style={style}
    />
  </picture>
);

export default ResponsivePicture;
