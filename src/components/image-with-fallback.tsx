'use client';

import Image, { type ImageProps } from 'next/image';
import { useState, useEffect } from 'react';

interface ImageWithFallbackProps extends ImageProps {
  fallbackSrc?: string;
}

const ImageWithFallback = (props: ImageWithFallbackProps) => {
  const { src, fallbackSrc, ...rest } = props;
  const [imgSrc, setImgSrc] = useState(src);

  useEffect(() => {
    setImgSrc(src);
  }, [src]);
  
  const defaultFallback = '/images/placeholder.png';

  return (
    <Image
      {...rest}
      src={imgSrc || (fallbackSrc || defaultFallback)}
      onError={() => {
        setImgSrc(fallbackSrc || defaultFallback);
      }}
    />
  );
};

export default ImageWithFallback;
