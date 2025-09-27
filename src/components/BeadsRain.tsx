import { useEffect, useRef } from "react";

type Bead = {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  swayPhase: number;
  hue: number;
  opacity: number;
};

type Props = {
  density?: number;
  maxRadius?: number;
  enabled?: boolean;
};

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

const BeadsRain = ({ density = 2.0, maxRadius = 2.6, enabled = true }: Props) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const beadsRef = useRef<Bead[]>([]);
  const lastTimeRef = useRef<number>(performance.now());
  const scrollVelRef = useRef<number>(0);
  const lastScrollYRef = useRef<number>(typeof window !== "undefined" ? window.scrollY : 0);
  const reduceMotion = useRef<boolean>(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduceMotion.current = media.matches;
    const handle = (e: MediaQueryListEvent) => (reduceMotion.current = e.matches);
    media.addEventListener?.("change", handle);
    return () => media.removeEventListener?.("change", handle);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === "undefined") return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = Math.max(1, window.devicePixelRatio || 1);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.floor(rect.width);
      height = Math.floor(rect.height);
      dpr = Math.max(1, window.devicePixelRatio || 1);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const area = width * height;
      const count = Math.round((area / 100000) * density);
      const newBeads: Bead[] = [];
      for (let i = 0; i < count; i++) {
        newBeads.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: 1.0 + Math.random() * maxRadius,
          speedY: 28 + Math.random() * 70,
          swayPhase: Math.random() * Math.PI * 2,
          hue: 28 + Math.random() * 20,
          opacity: 0.25 + Math.random() * 0.5,
        });
      }
      beadsRef.current = newBeads;
    };

    const onScroll = () => {
      const y = window.scrollY;
      const dy = y - lastScrollYRef.current;
      lastScrollYRef.current = y;
      scrollVelRef.current = scrollVelRef.current * 0.85 + dy * 0.15;
    };

    const draw = (time: number) => {
      const now = time;
      const dt = clamp((now - lastTimeRef.current) / 1000, 0, 0.066);
      lastTimeRef.current = now;

      ctx.clearRect(0, 0, width, height);

      const beads = beadsRef.current;
      const scrollBoost = clamp(Math.abs(scrollVelRef.current), 0, 120);
      const gravity = reduceMotion.current || !enabled ? 0 : 55 + scrollBoost;

      for (let i = 0; i < beads.length; i++) {
        const b = beads[i];
        b.y += (b.speedY + gravity * (0.2 + b.radius / (maxRadius + 0.6))) * dt;
        b.x += Math.sin(b.swayPhase + now * 0.0016) * 10 * dt;

        if (b.y - b.radius > height) {
          b.y = -b.radius - Math.random() * 20;
          b.x = Math.random() * width;
        }
        if (b.x < -10) b.x = width + 10;
        if (b.x > width + 10) b.x = -10;

        const grd = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.radius * 2);
        grd.addColorStop(0, `hsla(${b.hue}, 55%, 82%, ${b.opacity})`);
        grd.addColorStop(1, `hsla(${b.hue}, 55%, 55%, 0)`);
        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius * 2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = "rgba(255,255,255,0.02)";
      ctx.fillRect(0, 0, width, height);

      rafRef.current = requestAnimationFrame(draw);
    };

    const onVisibility = () => {
      if (document.hidden) {
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      } else if (!rafRef.current) {
        lastTimeRef.current = performance.now();
        rafRef.current = requestAnimationFrame(draw);
      }
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    lastTimeRef.current = performance.now();
    rafRef.current = requestAnimationFrame(draw);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [density, maxRadius, enabled]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 mix-blend-multiply dark:mix-blend-screen opacity-60 dark:opacity-25"
    />
  );
};

export default BeadsRain;


