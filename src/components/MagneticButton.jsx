import { useEffect, useState } from "react";
import {
  motion as Motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

export default function MagneticButton({
  as = "button",
  children,
  className = "",
  disabled = false,
  type = "button",
  ...props
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const reduceMotion = useReducedMotion();
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setCanHover(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  const sx = useSpring(x, { stiffness: 220, damping: 18 });
  const sy = useSpring(y, { stiffness: 220, damping: 18 });

  const enableMagnetic = canHover && !reduceMotion && !disabled;

  const onMove = (e) => {
    if (!enableMagnetic) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * 0.18);
    y.set(dy * 0.18);
  };

  const onLeave = () => {
    if (canHover && !reduceMotion) {
      x.set(0);
      y.set(0);
    }
  };

  const Component = as === "a" ? Motion.a : Motion.button;

  return (
    <Component
      style={enableMagnetic ? { x: sx, y: sy } : undefined}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
      type={as === "button" ? type : undefined}
      disabled={as === "button" ? disabled : undefined}
      className={`min-h-11 rounded-full border border-accent bg-accent px-5 py-3 text-sm text-bg transition-colors [@media(hover:hover)]:hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
