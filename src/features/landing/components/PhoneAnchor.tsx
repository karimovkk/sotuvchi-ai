import React, { useEffect, useRef, useState } from 'react';
import { usePhone, Place, PHONE_W, PHONE_H } from './PhoneExperienceContext';

/**
 * PhoneAnchor — a fixed-aspect placeholder that reserves the phone's footprint
 * and registers its position with the context. <PhoneStage> reads this anchor's
 * rect each frame to place the shared phone (desktop). When given children (the
 * mobile inline phone) it scales them to fit its measured width.
 */
export const PhoneAnchor: React.FC<{
  place: Place;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ place, children, style }) => {
  const { registerAnchor } = usePhone();
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    registerAnchor(place, ref.current);
    return () => registerAnchor(place, null);
  }, [place, registerAnchor]);

  useEffect(() => {
    if (!children) return;
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setScale(Math.min(1, el.clientWidth / PHONE_W)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [children]);

  return (
    <div
      ref={ref}
      aria-hidden={children ? undefined : true}
      style={{ width: PHONE_W, maxWidth: '100%', aspectRatio: `${PHONE_W} / ${PHONE_H}`, position: 'relative', ...style }}
    >
      {children && (
        <div style={{ position: 'absolute', top: 0, left: 0, width: PHONE_W, height: PHONE_H, transform: `scale(${scale})`, transformOrigin: 'top left' }}>
          {children}
        </div>
      )}
    </div>
  );
};
