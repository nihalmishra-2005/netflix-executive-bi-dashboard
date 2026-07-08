import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

/**
 * AnimatedCounter — counts up from 0 to `value` once it scrolls into view.
 * Used for every KPI card to give the dashboard its "live readout" feel.
 */
export default function AnimatedCounter({ value = 0, duration = 1.2, decimals = 0, suffix = "" }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = null;
    const target = Number(value) || 0;

    function step(timestamp) {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / (duration * 1000), 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(target * eased);
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }, [isInView, value, duration]);

  return (
    <motion.span ref={ref} className="font-mono tabular-nums">
      {display.toFixed(decimals)}
      {suffix}
    </motion.span>
  );
}
