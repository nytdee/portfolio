"use client";

import { useEffect, useRef } from "react";

const duration = 1050;
const turn = Math.PI * 2;

export default function SignalReveal() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.scrollY > 24 || window.location.hash) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const { width, height } = canvas.getBoundingClientRect();
    if (width === 0 || height === 0) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    context.scale(ratio, ratio);

    const centerX = width / 2;
    const centerY = height / 2;
    const ring = Math.min(width, height) * .18;
    const limit = Math.hypot(width, height) * .67;
    const particles = Array.from({ length: width < 700 ? 46 : 90 }, (_, index) => ({
      angle: (index * 2.399963 + Math.random() * .15) % turn,
      radius: ring + Math.random() * limit,
      delay: Math.random() * .17,
      size: .7 + Math.random() * 1.15,
    }));

    let frame: number;
    let start: number | undefined;
    const finish = () => {
      window.cancelAnimationFrame(frame);
      context.clearRect(0, 0, width, height);
    };

    const draw = (now: number) => {
      start ??= now;
      const time = (now - start) / duration;
      if (time >= 1) return finish();
      const fade = Math.min(1, time * 10, (1 - time) * 4);

      context.clearRect(0, 0, width, height);
      context.fillStyle = "rgba(18, 22, 18, " + (.30 * fade) + ")";
      context.fillRect(0, 0, width, height);

      for (const particle of particles) {
        const step = Math.max(0, Math.min(1, (time - particle.delay) / .52));
        const spread = (1 - step) ** 3;
        const radius = ring + (particle.radius - ring) * spread;
        const angle = particle.angle + .32 * spread;
        context.fillStyle = "rgba(236, 242, 211, " + (.84 * fade) + ")";
        context.fillRect(centerX + Math.cos(angle) * radius, centerY + Math.sin(angle) * radius, particle.size, particle.size);
      }

      const scan = (time - .53) / .32;
      if (scan > 0 && scan < 1) {
        context.fillStyle = "rgba(237, 244, 224, " + (Math.sin(scan * Math.PI) * .21) + ")";
        context.fillRect(0, scan * height, width, 2);
      }
      frame = window.requestAnimationFrame(draw);
    };
    frame = window.requestAnimationFrame(draw);
    window.addEventListener("scroll", finish, { passive: true, once: true });
    return () => {
      window.removeEventListener("scroll", finish);
      finish();
    };
  }, []);

  return <canvas className="signal-reveal" ref={canvasRef} aria-hidden="true" />;
}
