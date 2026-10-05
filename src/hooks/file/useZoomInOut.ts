import { useState } from 'react';

export const useZoomInOut = () => {
  const [scale, setScale] = useState(1.0);

  // 확대, 축소
  const zoomIn = () => setScale((prev) => Math.min(prev + 0.1, 3.0));
  const zoomOut = () => setScale((prev) => Math.max(prev - 0.1, 0.6));

  return { scale, zoomIn, zoomOut };
};
