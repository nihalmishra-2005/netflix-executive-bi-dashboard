import { motion } from "framer-motion";

/**
 * GlassCard — the base surface used throughout the dashboard.
 * `raised` uses a slightly stronger glass effect for emphasis (e.g. KPI cards).
 */
export default function GlassCard({ children, className = "", raised = false, delay = 0, signal = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: "easeOut" }}
      className={`${raised ? "glass-panel-raised" : "glass-panel"} rounded-2xl ${signal ? "signal-scan" : ""} ${className}`}
    >
      {children}
    </motion.div>
  );
}
