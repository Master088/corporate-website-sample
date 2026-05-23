import { useEffect, useRef } from 'react';

export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const move = (e: MouseEvent) => {
      dot.style.left = `${e.clientX}px`;
      dot.style.top = `${e.clientY}px`;
      ring.style.left = `${e.clientX}px`;
      ring.style.top = `${e.clientY}px`;
    };

    const grow = () => {
      dot.style.width = '20px';
      dot.style.height = '20px';
      ring.style.width = '58px';
      ring.style.height = '58px';
    };

    const shrink = () => {
      dot.style.width = '10px';
      dot.style.height = '10px';
      ring.style.width = '38px';
      ring.style.height = '38px';
    };

    document.addEventListener('mousemove', move);
    document.querySelectorAll('a, button, [data-cursor-grow]').forEach((el) => {
      el.addEventListener('mouseenter', grow);
      el.addEventListener('mouseleave', shrink);
    });

    return () => {
      document.removeEventListener('mousemove', move);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="fixed w-2.5 h-2.5 bg-gold rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 transition-[width,height] duration-200"
        style={{ top: 0, left: 0 }}
      />
      <div
        ref={ringRef}
        className="fixed w-[38px] h-[38px] border border-gold rounded-full pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 transition-all duration-150 opacity-50"
        style={{ top: 0, left: 0 }}
      />
    </>
  );
}
