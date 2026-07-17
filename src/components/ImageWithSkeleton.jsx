import { useState } from 'react';

const fallbackImage = 'space-fallback.svg';

function ImageWithSkeleton({ src, alt, className }) {
  const [loaded, setLoaded] = useState(false);

  const handleImageError = (event) => {
    const image = event.currentTarget;
    image.onerror = null;
    image.src = fallbackImage;
  };

  return (
    <div className={`image-shell ${className || ''}`}>
      {!loaded && <div className="image-skeleton" aria-hidden="true" />}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={(event) => {
          handleImageError(event);
          setLoaded(true);
        }}
        className={loaded ? 'is-loaded' : 'is-loading'}
      />
    </div>
  );
}

export default ImageWithSkeleton;
