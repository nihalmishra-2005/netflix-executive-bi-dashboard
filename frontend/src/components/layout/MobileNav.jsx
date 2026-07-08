import { useState } from "react";
import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiGrid, FiBarChart2, FiZap, FiFileText, FiDatabase, FiHome, FiMenu, FiX } from "react-icons/fi";

const NAV_ITEMS = [
  { to: "/", label: "Landing", icon: FiHome, end: true },
  { to: "/dashboard", label: "Dashboard", icon: FiGrid },
  { to: "/analytics", label: "Analytics", icon: FiBarChart2 },
  { to: "/insights", label: "Insights", icon: FiZap },
  { to: "/reports", label: "Reports", icon: FiFileText },
  { to: "/about", label: "About Dataset", icon: FiDatabase },
];

export default function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden sticky top-0 z-40" style={{ background: "rgba(11,11,13,0.85)", backdropFilter: "blur(12px)" }}>
      <div className="flex items-center justify-between px-4 py-3 border-b" style={{ borderColor: "var(--color-border-soft)" }}>
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-5 rounded-sm" style={{ background: "var(--color-brand-red)" }} />
          <span className="font-display text-lg tracking-wide" style={{ fontFamily: "var(--font-display)", color: "var(--color-text-primary)" }}>
            NETFLIX BI
          </span>
        </div>
        <button onClick={() => setOpen(!open)} aria-label="Toggle menu" style={{ color: "var(--color-text-primary)" }}>
          {open ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-b"
            style={{ borderColor: "var(--color-border-soft)" }}
          >
            <div className="px-3 py-3 space-y-1">
              {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium"
                  style={({ isActive }) => ({
                    background: isActive ? "rgba(229,9,20,0.12)" : "transparent",
                    color: isActive ? "#fff" : "var(--color-text-secondary)",
                  })}
                >
                  <Icon size={16} />
                  {label}
                </NavLink>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
