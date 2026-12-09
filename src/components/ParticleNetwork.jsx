import { useEffect, useRef } from "react";

const MAX_PARTICLES = 96;
const MAX_DPR = 1.5;
const DESKTOP_FRAME_INTERVAL = 1000 / 60;
const TOUCH_FRAME_INTERVAL = 1000 / 30;
const POINTER_RADIUS = 150;
const POINTER_RADIUS_SQUARED = POINTER_RADIUS * POINTER_RADIUS;
const TWO_PI = Math.PI * 2;

function readParticlePalette() {
  const styles = window.getComputedStyle(document.documentElement);
  const rgb =
    styles.getPropertyValue("--particle-rgb").trim() ||
    styles.getPropertyValue("--fg").trim();
  const channels = rgb.split(/\s+/).filter(Boolean).join(", ");
  const particleOpacity = Number.parseFloat(
    styles.getPropertyValue("--particle-opacity")
  );
  const connectionOpacity = Number.parseFloat(
    styles.getPropertyValue("--particle-line-opacity")
  );
  const glowOpacity = Number.parseFloat(
    styles.getPropertyValue("--particle-glow-opacity")
  );

  return {
    color: `rgb(${channels})`,
    particleOpacity: Number.isFinite(particleOpacity)
      ? particleOpacity
      : 0.18,
    connectionOpacity: Number.isFinite(connectionOpacity)
      ? connectionOpacity
      : 0.1,
    glowOpacity: Number.isFinite(glowOpacity) ? glowOpacity : 0.08,
  };
}

export default function ParticleNetwork() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) {
      console.warn("Particle network is unavailable without a 2D canvas context.");
      return undefined;
    }

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    const coarsePointerQuery = window.matchMedia("(pointer: coarse)");
    const particles = [];
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0, active: false };

    let width = 0;
    let height = 0;
    let pixelRatio = 1;
    let connectionDistance = 100;
    let connectionDistanceSquared = connectionDistance * connectionDistance;
    let palette = readParticlePalette();
    let reducedMotion = reducedMotionQuery.matches;
    let coarsePointer = coarsePointerQuery.matches;
    let visible = true;
    let pointerListenersAttached = false;
    let frameId = 0;
    let previousFrameTime = 0;

    const createParticle = () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      angle: Math.random() * TWO_PI,
      turnRate: (Math.random() - 0.5) * 0.12,
      speed: coarsePointer
        ? 7 + Math.random() * 7
        : 10 + Math.random() * 14,
      impulseX: 0,
      impulseY: 0,
      size: 0.65 + Math.random() * 1.1,
      depth: 0.4 + Math.random() * 0.55,
    });

    const stopAnimation = () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      frameId = 0;
      previousFrameTime = 0;
    };

    const draw = (delta) => {
      context.clearRect(0, 0, width, height);

      if (!reducedMotion && delta > 0) {
        if (pointer.active && !coarsePointer) {
          pointer.x += (pointer.targetX - pointer.x) * 0.12;
          pointer.y += (pointer.targetY - pointer.y) * 0.12;
        }

        const impulseDamping = Math.pow(0.88, delta * 60);
        const turnScale = delta;

        for (const particle of particles) {
          particle.angle += particle.turnRate * turnScale;
          if (particle.angle > TWO_PI) particle.angle -= TWO_PI;
          else if (particle.angle < 0) particle.angle += TWO_PI;

          if (pointer.active && !coarsePointer) {
            const dx = particle.x - pointer.x;
            const dy = particle.y - pointer.y;
            const distanceSquared = dx * dx + dy * dy;

            if (distanceSquared > 0 && distanceSquared < POINTER_RADIUS_SQUARED) {
              const distance = Math.sqrt(distanceSquared);
              const force = (1 - distance / POINTER_RADIUS) * 24 * delta;
              particle.impulseX += (dx / distance) * force;
              particle.impulseY += (dy / distance) * force;
            }
          }

          particle.impulseX *= impulseDamping;
          particle.impulseY *= impulseDamping;

          const velocityX =
            Math.cos(particle.angle) * particle.speed + particle.impulseX;
          const velocityY =
            Math.sin(particle.angle) * particle.speed + particle.impulseY;
          particle.x += velocityX * delta;
          particle.y += velocityY * delta;

          if (particle.x < 0 || particle.x > width) {
            particle.x = Math.max(0, Math.min(width, particle.x));
            particle.angle = Math.PI - particle.angle;
            particle.impulseX *= -0.5;
          }
          if (particle.y < 0 || particle.y > height) {
            particle.y = Math.max(0, Math.min(height, particle.y));
            particle.angle = -particle.angle;
            particle.impulseY *= -0.5;
          }
        }
      }

      context.strokeStyle = palette.color;
      context.lineWidth = 0.7;
      context.lineCap = "round";

      for (let first = 0; first < particles.length; first += 1) {
        const particle = particles[first];

        for (let second = first + 1; second < particles.length; second += 1) {
          const neighbor = particles[second];
          const dx = neighbor.x - particle.x;
          const dy = neighbor.y - particle.y;
          const distanceSquared = dx * dx + dy * dy;
          if (distanceSquared >= connectionDistanceSquared) continue;

          const distance = Math.sqrt(distanceSquared);
          const fade = 1 - distance / connectionDistance;
          const depth = 0.55 + (particle.depth + neighbor.depth) * 0.25;

          context.globalAlpha = palette.connectionOpacity * fade * depth;
          context.beginPath();
          context.moveTo(particle.x, particle.y);
          context.lineTo(neighbor.x, neighbor.y);
          context.stroke();
        }
      }

      context.fillStyle = palette.color;
      for (const particle of particles) {
        context.globalAlpha = palette.glowOpacity * particle.depth;
        context.beginPath();
        context.arc(
          particle.x,
          particle.y,
          particle.size * 2.4,
          0,
          TWO_PI
        );
        context.fill();

        context.globalAlpha = palette.particleOpacity * particle.depth;
        context.beginPath();
        context.arc(particle.x, particle.y, particle.size, 0, TWO_PI);
        context.fill();
      }

      context.globalAlpha = 1;
    };

    const requestFrame = () => {
      if (
        frameId ||
        reducedMotion ||
        !visible ||
        document.visibilityState === "hidden"
      ) {
        return;
      }

      frameId = window.requestAnimationFrame((time) => {
        frameId = 0;
        const frameInterval = coarsePointer
          ? TOUCH_FRAME_INTERVAL
          : DESKTOP_FRAME_INTERVAL;

        if (previousFrameTime && time - previousFrameTime < frameInterval) {
          requestFrame();
          return;
        }

        const delta = previousFrameTime
          ? Math.min((time - previousFrameTime) / 1000, 0.05)
          : 0;
        previousFrameTime = time;
        draw(delta);
        requestFrame();
      });
    };

    const handlePointerMove = (event) => {
      if (!pointer.active) {
        pointer.x = event.clientX;
        pointer.y = event.clientY;
      }
      pointer.targetX = event.clientX;
      pointer.targetY = event.clientY;
      pointer.active = true;
    };

    const handlePointerOut = (event) => {
      if (!event.relatedTarget) pointer.active = false;
    };

    const syncPointerListeners = () => {
      const shouldAttach = !coarsePointer && !reducedMotion;
      if (shouldAttach && !pointerListenersAttached) {
        window.addEventListener("pointermove", handlePointerMove, {
          passive: true,
        });
        window.addEventListener("pointerout", handlePointerOut, {
          passive: true,
        });
        pointerListenersAttached = true;
      } else if (!shouldAttach && pointerListenersAttached) {
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("pointerout", handlePointerOut);
        pointer.active = false;
        pointerListenersAttached = false;
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        stopAnimation();
      } else {
        draw(0);
        requestFrame();
      }
    };

    const handleReducedMotionChange = (event) => {
      reducedMotion = event.matches;
      stopAnimation();
      syncPointerListeners();
      draw(0);
      requestFrame();
    };

    const resize = () => {
      const oldWidth = width;
      const oldHeight = height;
      width = window.innerWidth;
      height = window.innerHeight;
      pixelRatio = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      coarsePointer = coarsePointerQuery.matches;
      syncPointerListeners();

      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      if (oldWidth && oldHeight) {
        for (const particle of particles) {
          particle.x = (particle.x / oldWidth) * width;
          particle.y = (particle.y / oldHeight) * height;
        }
      }

      const area = width * height;
      const minimum = coarsePointer ? 16 : 24;
      const density = coarsePointer ? 24000 : 18000;
      const count = Math.min(
        MAX_PARTICLES,
        Math.max(minimum, Math.round(area / density))
      );
      while (particles.length > count) particles.pop();
      while (particles.length < count) particles.push(createParticle());

      connectionDistance = Math.min(
        138,
        Math.max(coarsePointer ? 70 : 84, Math.sqrt(area) * 0.11)
      );
      connectionDistanceSquared = connectionDistance * connectionDistance;
      draw(0);
      requestFrame();
    };

    const observer =
      typeof window.IntersectionObserver === "function"
        ? new window.IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            if (visible) requestFrame();
            else stopAnimation();
          })
        : null;
    observer?.observe(canvas);

    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);
    reducedMotionQuery.addEventListener("change", handleReducedMotionChange);
    coarsePointerQuery.addEventListener("change", resize);

    resize();

    return () => {
      stopAnimation();
      observer?.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      reducedMotionQuery.removeEventListener(
        "change",
        handleReducedMotionChange
      );
      coarsePointerQuery.removeEventListener("change", resize);
      if (pointerListenersAttached) {
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("pointerout", handlePointerOut);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
