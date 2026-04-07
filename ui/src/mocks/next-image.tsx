import React from 'react';

const Image = React.forwardRef<HTMLImageElement, any>(({ src, alt, width, height, fill, style, className, ...props }, ref) => {
  // Mock Next.js Image component
  const imageStyle: React.CSSProperties = {
    ...style,
  };

  if (fill) {
    imageStyle.position = 'absolute';
    imageStyle.height = '100%';
    imageStyle.width = '100%';
    imageStyle.left = 0;
    imageStyle.top = 0;
    imageStyle.right = 0;
    imageStyle.bottom = 0;
    imageStyle.color = 'transparent';
  } else {
    if (width) imageStyle.width = width;
    if (height) imageStyle.height = height;
  }

  let finalSrc = src;
  if (typeof src === 'object' && src !== null && 'src' in src) {
    finalSrc = src.src;
  }

  return <img ref={ref} src={finalSrc} alt={alt || ''} style={imageStyle} className={className} {...props} />;
});

Image.displayName = 'NextImageMock';

export default Image;
