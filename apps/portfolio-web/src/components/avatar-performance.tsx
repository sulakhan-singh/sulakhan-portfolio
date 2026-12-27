'use client';
import { useEffect, useRef, useState, type RefObject } from 'react';
import Image from 'next/image';
import { useReducedMotion } from 'framer-motion';

const layerNames = ['torso', 'leg-left', 'leg-right', 'head', 'upper', 'forearm'] as const;
type Layers = Record<typeof layerNames[number], HTMLImageElement>;
const smooth = (n: number) => { const t = Math.max(0, Math.min(1, n)); return t * t * (3 - 2 * t); };

export function AvatarPerformance({ speaking, greeting, speechCue }: { speaking: boolean; greeting: number; speechCue: RefObject<number> }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const layers = useRef<Layers | null>(null);
  const speakingRef = useRef(false);
  const [ready, setReady] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => { speakingRef.current = speaking; }, [speaking]);
  useEffect(() => {
    let active = true;
    Promise.all(layerNames.map(name => new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new window.Image();
      image.onload = () => resolve(image);
      image.onerror = reject;
      image.src = '/avatar-' + name + '.png';
    }))).then(images => {
      if (!active) return;
      layers.current = Object.fromEntries(layerNames.map((name, i) => [name, images[i]])) as Layers;
      setReady(true);
    }).catch(() => { /* Keep the static reference if a layer cannot load. */ });
    return () => { active = false; layers.current = null; };
  }, []);

  useEffect(() => {
    const context = canvas.current?.getContext('2d');
    if (!ready || !context || !layers.current) return;
    const ctx = context;
    const art = layers.current;
    const start = performance.now();
    let frame = 0;
    let lastDraw = -Infinity;
    function draw(now: number) {
      if (!reduced && (now - lastDraw < 32 || document.hidden)) {
        frame = requestAnimationFrame(draw);
        return;
      }
      lastDraw = now;
      const t = (now - start) / 1000;
      const wave = reduced ? 0 : smooth((t - .25) / .85) * (1 - smooth((t - 3.1) / 1.1));
      const cue = speechCue.current ? Math.exp(-Math.max(0, now - speechCue.current) / 400) : 0;
      const gesture = !reduced && speakingRef.current
        ? (1 - wave) * (.5 - .5 * Math.cos(t * 1.8)) * (5 + 3 * cue) : 0;
      const rad = Math.PI / 180;
      ctx.clearRect(0, 0, 800, 1000);
      ctx.save();
      ctx.translate(300, 12);

      // The head, torso and legs stay fixed. Only the arm joints are animated.
      ctx.drawImage(art['leg-left'], 0, 0);
      ctx.drawImage(art['leg-right'], 0, 0);
      ctx.save();
      ctx.translate(101, 246);
      ctx.rotate((wave * (48 + 3 * Math.sin(t * 3)) + gesture) * rad);
      ctx.translate(-101, -246);
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(82, 391, 18, 19, 0, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(art.upper, 63, 374, 39, 28, 63, 372, 39, 40);
      ctx.restore();
      ctx.drawImage(art.upper, 0, 0);
      ctx.translate(80, 392);
      ctx.rotate((wave * (117 + 8 * Math.sin((t - .8) * 7)) + gesture * .65) * rad);
      ctx.translate(-80, -392);
      ctx.drawImage(art.forearm, 0, 0);
      ctx.restore();
      ctx.drawImage(art.torso, 0, 0);
      ctx.drawImage(art.head, 0, 0);
      ctx.restore();
      if (!reduced) frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [ready, greeting, reduced, speechCue]);

  return <div className="avatar-performance">
    {!ready && <Image src="/avatar-reference.png" width={400} height={970} alt="Sulakhan Singh’s illustrated full-body avatar" priority className="avatar-fallback"/>}
    <canvas ref={canvas} width={800} height={1000} className={ready ? 'avatar-canvas' : 'avatar-canvas pending'} role="img" aria-label="Sulakhan Singh’s animated full-body avatar" aria-hidden={!ready}/>
  </div>;
}
