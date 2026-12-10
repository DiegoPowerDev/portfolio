"use client";

import { useEffect, useRef } from "react";
import { HOLIDAY_MODE } from "@/content/season";

/* ──────────────────────────────────────────────
   CONFIG — modifica aquí todo lo que quieras
   ────────────────────────────────────────────── */

/** Navidad: tu nieve original (blanca, cayendo) */
const SNOW = {
  particleCount: 55,
  color: "255, 255, 255",
  maxOpacity: 0.8,
  direction: "down",
  speedY: { min: 0.4, max: 1.2 },
  driftX: { min: -2, max: 2 },
  size: { min: 0.5, max: 4.5 },
  life: { min: 6, max: 12 },
  fadeInUntil: 0.15,
  fadeOutFrom: 0.7,
  spawnOffset: 100,
};

/** Resto del año: motas doradas que suben (colores de marca) */
const MOTES = {
  ...SNOW,
  particleCount: 36,
  color: "251, 191, 36",
  maxOpacity: 0.55,
  direction: "up",
  speedY: { min: 0.2, max: 0.6 },
  driftX: { min: -0.6, max: 0.6 },
  size: { min: 0.8, max: 2.6 },
};

const CONFIG = HOLIDAY_MODE ? SNOW : MOTES;

/* ────────────────────────────────────────────── */

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  driftX: number;
  driftPhase: number;
  opacity: number;
  life: number;
  maxLife: number;
}

export default function EmberParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    function resize() {
      width = canvas!.width = window.innerWidth;
      height = canvas!.height = window.innerHeight;
    }
    window.addEventListener("resize", resize);

    const goingUp = CONFIG.direction === "up";

    function createParticle(): Particle {
      const maxLife =
        CONFIG.life.min + Math.random() * (CONFIG.life.max - CONFIG.life.min);

      return {
        x: Math.random() * width,
        y: goingUp
          ? height + Math.random() * CONFIG.spawnOffset
          : -Math.random() * CONFIG.spawnOffset,
        size:
          CONFIG.size.min + Math.random() * (CONFIG.size.max - CONFIG.size.min),
        speedY:
          CONFIG.speedY.min +
          Math.random() * (CONFIG.speedY.max - CONFIG.speedY.min),
        driftX:
          CONFIG.driftX.min +
          Math.random() * (CONFIG.driftX.max - CONFIG.driftX.min),
        driftPhase: Math.random() * Math.PI * 2,
        opacity: 0,
        life: 0,
        maxLife,
      };
    }

    const particles: Particle[] = Array.from(
      { length: CONFIG.particleCount },
      () => {
        const p = createParticle();
        // distribución inicial en toda la pantalla
        p.y = Math.random() * height;
        p.life = Math.random() * p.maxLife;
        return p;
      },
    );

    let animationId: number;

    function animate() {
      ctx!.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.life += 0.016; // ~60fps

        // Movimiento vertical según dirección
        p.y += goingUp ? -p.speedY : p.speedY;

        // Drift horizontal (oscilación)
        p.x += Math.sin(p.life + p.driftPhase) * p.driftX;

        // Fade in / fade out
        const lifeRatio = p.life / p.maxLife;
        if (lifeRatio < CONFIG.fadeInUntil) {
          p.opacity = lifeRatio / CONFIG.fadeInUntil;
        } else if (lifeRatio > CONFIG.fadeOutFrom) {
          p.opacity =
            1 - (lifeRatio - CONFIG.fadeOutFrom) / (1 - CONFIG.fadeOutFrom);
        } else {
          p.opacity = 1;
        }
        p.opacity = Math.max(0, Math.min(1, p.opacity)) * CONFIG.maxOpacity;

        // Dibujar
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(${CONFIG.color}, ${p.opacity})`;
        ctx!.shadowColor = `rgba(${CONFIG.color}, ${p.opacity})`;
        ctx!.fill();

        // Reset cuando muere o sale de pantalla
        const outOfBounds = goingUp ? p.y < -20 : p.y > height + 20;
        if (p.life >= p.maxLife || outOfBounds) {
          Object.assign(p, createParticle());
        }
      }

      animationId = requestAnimationFrame(animate);
    }

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 -z-[5]"
      aria-hidden="true"
    />
  );
}
