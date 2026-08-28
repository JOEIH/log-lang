import { useLayoutEffect, useRef, useState } from 'react';

export const useGetPdfViewSize = () => {
  const [size, setSize] = useState({ width: 0, height: 0 });
  const pageRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = pageRef.current;
    if (!el) return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      setSize({ width: rect.width, height: rect.height });
    };

    updateSize();

    const observer = new ResizeObserver(updateSize);
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return { pageRef, size, setSize };
};
