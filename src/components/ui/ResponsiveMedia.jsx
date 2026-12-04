import React from 'react';

function applyCloudinaryTransform(url, width) {
  if (!url || typeof url !== 'string') return url;
  if (!url.includes('res.cloudinary.com') || !url.includes('/upload/')) return url;
  if (url.includes('/f_auto') || url.includes('/q_auto')) return url;
  const transform = width ? `f_auto,q_auto,w_${width},c_limit` : 'f_auto,q_auto';
  return url.replace('/upload/', `/upload/${transform}/`);
}

/**
 * Renders optimized responsive images or streaming video with Cloudinary auto-format/quality
 * and clean fallbacks for local `/images/...` public assets.
 */
export default function ResponsiveMedia({
  src,
  alt = 'ZARKO Sportswear',
  type = 'image',
  poster = '',
  className = '',
  width,
  height,
  priority = false,
  controls = true,
  autoPlay = false,
  loop = false,
  muted = true,
}) {
  if (!src) return null;

  const isVideo = type === 'video' || /\.(mp4|webm|mov)(\?.*)?$/i.test(src);

  if (isVideo) {
    const videoSrc = src.includes('res.cloudinary.com') ? applyCloudinaryTransform(src) : src;
    const derivedPoster =
      poster ||
      (src.includes('res.cloudinary.com')
        ? src.replace('/upload/', '/upload/so_1,f_auto,q_auto/').replace(/\.(mp4|webm|mov)$/i, '.jpg')
        : undefined);

    return (
      <video
        src={videoSrc}
        poster={derivedPoster}
        className={className}
        controls={controls}
        autoPlay={autoPlay}
        loop={loop}
        muted={muted}
        playsInline
        preload="metadata"
      />
    );
  }

  const isCloudinary = src.includes('res.cloudinary.com');
  const finalSrc = isCloudinary ? applyCloudinaryTransform(src, 1200) : src;
  const srcSet = isCloudinary
    ? [400, 800, 1200, 1600].map((w) => `${applyCloudinaryTransform(src, w)} ${w}w`).join(', ')
    : undefined;

  return (
    <img
      src={finalSrc}
      srcSet={srcSet}
      sizes={srcSet ? '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 1200px' : undefined}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      className={className}
    />
  );
}
