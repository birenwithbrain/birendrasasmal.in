"use client";

import { useEffect, useRef } from "react";

const PITCH = 4;
const DOT_RADIUS = 1.25;
const MAX_PARTICLES = 2400;
const FIELD_RADIUS = 76;
const PUSH = 5200;
const STIFFNESS = 115;
const DAMPING = 0.72;
const REST = 0.06;

export function ParticleName({ text }: { text: string }) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const heading = headingRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const desktop = window.matchMedia("(min-width: 1024px) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!heading || !canvas || !ctx || !desktop.matches || reducedMotion.matches) {
      return;
    }

    let width = 0;
    let height = 0;
    let count = 0;
    let frame = 0;
    let lastTime = 0;
    let pointer: { x: number; y: number } | null = null;
    let active = true;

    let homeX = new Float32Array(0);
    let homeY = new Float32Array(0);
    let x = new Float32Array(0);
    let y = new Float32Array(0);
    let vx = new Float32Array(0);
    let vy = new Float32Array(0);
    let stiffness = new Float32Array(0);

    const sample = () => {
      const dpr = window.devicePixelRatio || 1;
      width = heading.clientWidth;
      height = heading.clientHeight;
      if (!width || !height) return;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const offscreen = document.createElement("canvas");
      offscreen.width = canvas.width;
      offscreen.height = canvas.height;
      const offCtx = offscreen.getContext("2d", { willReadFrequently: true });
      if (!offCtx) return;

      const style = getComputedStyle(heading);
      offCtx.scale(dpr, dpr);
      offCtx.font = style.font;
      offCtx.textAlign = "left";
      offCtx.textBaseline = "middle";
      offCtx.letterSpacing = style.letterSpacing;
      const baseSize = Number.parseFloat(style.fontSize);
      const metrics = offCtx.measureText(text);
      const tracking = Number.parseFloat(style.letterSpacing) || 0;
      const textWidth = metrics.width + tracking * Math.max(0, text.length - 1);
      const fitScale = Math.min(1, (width * 0.98) / Math.max(1, textWidth));
      if (fitScale < 1) {
        offCtx.font = `${style.fontWeight} ${baseSize * fitScale}px ${style.fontFamily}`;
      }
      const fittedWidth = offCtx.measureText(text).width +
        tracking * fitScale * Math.max(0, text.length - 1);
      const left = Math.max(0, (width - fittedWidth) / 2);
      offCtx.fillStyle = "#ffffff";
      offCtx.fillText(text, left, height / 2);

      const pixels = offCtx.getImageData(0, 0, offscreen.width, offscreen.height).data;
      const pointsX: number[] = [];
      const pointsY: number[] = [];
      let pitch = PITCH;

      while (true) {
        pointsX.length = 0;
        pointsY.length = 0;
        for (let py = pitch / 2; py < height; py += pitch) {
          for (let px = pitch / 2; px < width; px += pitch) {
            const index = (Math.round(py * dpr) * offscreen.width + Math.round(px * dpr)) * 4;
            if (pixels[index + 3] > 128) {
              pointsX.push(px);
              pointsY.push(py);
            }
          }
        }
        if (pointsX.length <= MAX_PARTICLES) break;
        pitch *= 1.15;
      }

      count = pointsX.length;
      homeX = Float32Array.from(pointsX);
      homeY = Float32Array.from(pointsY);
      x = Float32Array.from(pointsX);
      y = Float32Array.from(pointsY);
      vx = new Float32Array(count);
      vy = new Float32Array(count);
      stiffness = new Float32Array(count);
      for (let i = 0; i < count; i++) {
        stiffness[i] = STIFFNESS * (0.8 + Math.random() * 0.4);
      }
      draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      for (let i = 0; i < count; i++) {
        ctx.moveTo(x[i] + DOT_RADIUS, y[i]);
        ctx.arc(x[i], y[i], DOT_RADIUS, 0, Math.PI * 2);
      }
      ctx.fill();
    };

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 1 / 30);
      lastTime = now;
      let moving = false;

      for (let i = 0; i < count; i++) {
        const k = stiffness[i];
        const damping = 2 * DAMPING * Math.sqrt(k);
        let ax = k * (homeX[i] - x[i]) - damping * vx[i];
        let ay = k * (homeY[i] - y[i]) - damping * vy[i];

        if (pointer) {
          const dx = x[i] - pointer.x;
          const dy = y[i] - pointer.y;
          const distanceSquared = dx * dx + dy * dy;
          if (distanceSquared > 0.01 && distanceSquared < FIELD_RADIUS * FIELD_RADIUS) {
            const distance = Math.sqrt(distanceSquared);
            const force = PUSH * (1 - distance / FIELD_RADIUS) ** 2;
            ax += (dx / distance) * force;
            ay += (dy / distance) * force;
          }
        }

        vx[i] += ax * dt;
        vy[i] += ay * dt;
        x[i] += vx[i] * dt;
        y[i] += vy[i] * dt;

        if (
          Math.abs(vx[i]) > REST ||
          Math.abs(vy[i]) > REST ||
          (!pointer &&
            (Math.abs(homeX[i] - x[i]) > REST || Math.abs(homeY[i] - y[i]) > REST))
        ) {
          moving = true;
        }
      }

      draw();
      frame = moving && active ? requestAnimationFrame(step) : 0;
    };

    const wake = () => {
      if (frame || !active) return;
      lastTime = performance.now();
      frame = requestAnimationFrame(step);
    };

    const onMove = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
      wake();
    };

    const onLeave = () => {
      pointer = null;
      wake();
    };

    const onClick = (event: MouseEvent) => {
      const bounds = canvas.getBoundingClientRect();
      const cx = event.clientX - bounds.left;
      const cy = event.clientY - bounds.top;
      for (let i = 0; i < count; i++) {
        const dx = x[i] - cx;
        const dy = y[i] - cy;
        const distance = Math.hypot(dx, dy) || 1;
        const speed = 420 + Math.random() * 850;
        vx[i] += (dx / distance) * speed;
        vy[i] += (dy / distance) * speed;
      }
      wake();
    };

    sample();
    const resize = new ResizeObserver(sample);
    resize.observe(heading);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("click", onClick);

    return () => {
      active = false;
      if (frame) cancelAnimationFrame(frame);
      resize.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("click", onClick);
    };
  }, [text]);

  return (
    <h1
      ref={headingRef}
      className="relative hidden w-full text-[clamp(3.2rem,10vw,5.5rem)] font-semibold leading-[0.82] tracking-[-0.085em] text-white lg:block lg:whitespace-nowrap lg:text-[clamp(3.1rem,10vw,12.5rem)]"
    >
      <span className="invisible" aria-hidden="true">{text}</span>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-auto absolute inset-0 h-full w-full cursor-pointer"
      />
      <span className="sr-only">{text}</span>
    </h1>
  );
}
