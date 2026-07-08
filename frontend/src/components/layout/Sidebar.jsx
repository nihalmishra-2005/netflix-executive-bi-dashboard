import { NavLink } from "react-router-dom";
import { FiGrid, FiBarChart2, FiZap, FiFileText, FiDatabase, FiHome } from "react-icons/fi";

const NAV_ITEMS = [
  { to: "/", label: "Landing", icon: FiHome, end: true },
  { to: "/dashboard", label: "Dashboard", icon: FiGrid },
  { to: "/analytics", label: "Analytics", icon: FiBarChart2 },
  { to: "/insights", label: "Insights", icon: FiZap },
  { to: "/reports", label: "Reports", icon: FiFileText },
  { to: "/about", label: "About Dataset", icon: FiDatabase },
];

export default function Sidebar() {
  return (
    <aside
      className="hidden lg:flex flex-col w-60 h-screen sticky top-0 shrink-0 border-r"
      style={{ borderColor: "var(--color-border-soft)", background: "rgba(11,11,13,0.7)" }}
    >
      <div className="px-6 py-6">
        <div className="flex items-center gap-2">
          <span className="w-2 h-6 rounded-sm" style={{ background: "var(--color-brand-red)" }} />
          <span className="font-display text-2xl tracking-wide" style={{ fontFamily: "var(--font-display)", color: "var(--color-text-primary)" }}>
            NETFLIX BI
          </span>
        </div>
        <p className="text-[10px] font-mono uppercase tracking-[0.15em] mt-1" style={{ color: "var(--color-text-tertiary)" }}>
          Executive Intelligence
        </p>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                isActive ? "text-white" : ""
              }`
            }
            style={({ isActive }) => ({
              background: isActive ? "linear-gradient(135deg, rgba(229,9,20,0.18), rgba(229,9,20,0.04))" : "transparent",
              color: isActive ? "#fff" : "var(--color-text-secondary)",
              borderLeft: isActive ? "2px solid var(--color-brand-red)" : "2px solid transparent",
            })}
          >
            <Icon size={16} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="px-6 py-5 text-[11px] font-mono" style={{ color: "var(--color-text-tertiary)" }}>
        v1.0 · Data as of Sep 2021
      </div>
    </aside>
  );
}
