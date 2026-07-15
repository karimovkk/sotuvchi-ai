import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'motion/react';
import { usePhone, PHONE_W, PHONE_H, Place } from './PhoneExperienceContext';
import { PhoneChat } from './PhoneChat';

/**
 * PhoneStage — desktop-only fixed overlay that owns the *position* of the one
 * shared phone. A single rAF loop reads the anchors and picks a "home" (Hero or
 * Demo) from scroll position, so the phone follows the page both ways. When home
 * changes it performs a slow, 3D flight (perspective + rotateY/rotateX) between
 * the two spots; otherwise it stays glued via a stiff spring.
 */
const FLIGHT_MS = 1250;
const REST_ROTY = -14; // resting 3D side-turn so the CSS phone reads as a device

export const PhoneStage: React.FC = () => {
  const { getAnchor } = usePhone();

  const reduced = useRef<boolean>(
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  ).current;

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const mscale = useMotionValue(1);
  const dropY = useMotionValue(0);
  const entScale = useMotionValue(1);
  const rotY = useMotionValue(0);
  const rotX = useMotionValue(0);
  const opacity = useMotionValue(0);
  const yTotal = useTransform([my, dropY], ([a, b]) => (a as number) + (b as number));
  const scaleTotal = useTransform([mscale, entScale], ([a, b]) => (a as number) * (b as number));

  const cur = useRef({ x: 0, y: 0, s: 1 });
  const vel = useRef({ x: 0, y: 0, s: 0 });
  const inited = useRef(false);
  const rafRef = useRef(0);
  const lastT = useRef(0);
  const homeRef = useRef<Place | null>(null);
  const spinTarget = useRef(REST_ROTY);
  const flightEnd = useRef(0);

  const entrance = () => {
    rotY.set(REST_ROTY);
    if (reduced) { animate(opacity, 1, { duration: 0.3 }); return; }
    dropY.set(-340); entScale.set(0.82); rotY.set(REST_ROTY - 100); rotX.set(22); opacity.set(0);
    animate(dropY, 0, { type: 'spring', stiffness: 55, damping: 13 });
    animate(entScale, 1, { type: 'spring', stiffness: 55, damping: 13 });
    animate(rotY, REST_ROTY, { duration: 1.3, ease: [0.16, 1, 0.3, 1] });
    animate(rotX, 0, { duration: 1.3, ease: [0.16, 1, 0.3, 1] });
    animate(opacity, 1, { duration: 0.6 });
  };

  const triggerFlight = (home: Place) => {
    flightEnd.current = performance.now() + FLIGHT_MS;
    if (reduced) return;
    const dir = home === 'demo' ? -1 : 1;
    spinTarget.current += dir * 360;
    animate(rotY, spinTarget.current, { duration: 1.15, ease: [0.16, 1, 0.3, 1] });
    animate(rotX, [0, dir * -12, 0], { duration: 1.15, ease: 'easeInOut' });
  };

  useEffect(() => {
    const frame = (t: number) => {
      const dt = Math.min(0.032, (t - lastT.current) / 1000 || 0.016);
      lastT.current = t;

      const heroEl = getAnchor('hero');
      const demoEl = getAnchor('demo');
      let home = homeRef.current;
      let rect: DOMRect | null = null;

      if (heroEl && demoEl && heroEl.offsetParent !== null) {
        const hr = heroEl.getBoundingClientRect();
        const dr = demoEl.getBoundingClientRect();
        const vpc = window.innerHeight / 2;
        const hd = Math.abs(hr.top + hr.height / 2 - vpc);
        const dd = Math.abs(dr.top + dr.height / 2 - vpc);
        const margin = window.innerHeight * 0.12; // hysteresis to avoid flip-flop
        if (!home) home = hd <= dd ? 'hero' : 'demo';
        else if (home === 'hero' && dd < hd - margin) home = 'demo';
        else if (home === 'demo' && hd < dd - margin) home = 'hero';
        rect = home === 'hero' ? hr : dr;
      } else if (demoEl && (!heroEl || heroEl.offsetParent === null)) {
        home = 'demo'; rect = demoEl.getBoundingClientRect();
      } else if (heroEl) {
        home = 'hero'; rect = heroEl.getBoundingClientRect();
      }

      if (rect && rect.width > 0 && home) {
        const tgt = {
          x: rect.left + rect.width / 2 - PHONE_W / 2,
          y: rect.top + rect.height / 2 - PHONE_H / 2,
          s: rect.width / PHONE_W,
        };
        if (!inited.current) {
          inited.current = true;
          homeRef.current = home;
          cur.current = { ...tgt };
          vel.current = { x: 0, y: 0, s: 0 };
          mx.set(tgt.x); my.set(tgt.y); mscale.set(tgt.s);
          entrance();
        } else {
          if (home !== homeRef.current) {
            triggerFlight(home);
            homeRef.current = home;
          }
          const flying = performance.now() < flightEnd.current;
          const k = flying ? 80 : 620;
          const d = flying ? 18 : 52;
          (['x', 'y', 's'] as const).forEach((ax) => {
            const a = k * (tgt[ax] - cur.current[ax]) - d * vel.current[ax];
            vel.current[ax] += a * dt;
            cur.current[ax] += vel.current[ax] * dt;
          });
          mx.set(cur.current.x); my.set(cur.current.y); mscale.set(cur.current.s);
        }
      }
      rafRef.current = requestAnimationFrame(frame);
    };

    rafRef.current = requestAnimationFrame(frame);
    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(rafRef.current);
      else { lastT.current = 0; rafRef.current = requestAnimationFrame(frame); }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      cancelAnimationFrame(rafRef.current);
      document.removeEventListener('visibilitychange', onVisibility);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 20, pointerEvents: 'none' }}>
      <motion.div
        style={{
          position: 'absolute', top: 0, left: 0,
          width: PHONE_W, height: PHONE_H,
          x: mx, y: yTotal, scale: scaleTotal,
          rotateY: rotY, rotateX: rotX, opacity,
          transformPerspective: 1200,
          transformOrigin: 'center center',
          pointerEvents: 'auto',
          willChange: 'transform',
        }}
      >
        <PhoneChat />
      </motion.div>
    </div>
  );
};
