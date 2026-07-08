import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FiArrowRight, FiGrid, FiBarChart2, FiZap, FiFileText, FiDatabase } from "react-icons/fi";
import useApiData from "../hooks/useApiData";
import { endpoints } from "../api/client";
import AnimatedCounter from "../components/ui/AnimatedCounter";
import GlassCard from "../components/ui/GlassCard";

const FEATURES = [
  { to: "/dashboard", icon: FiGrid, title: "Dashboard", desc: "Executive KPIs and headline charts at a glance." },
  { to: "/analytics", icon: FiBarChart2, title: "Analytics", desc: "15 charts, fully filterable — genre, geography, ratings, runtime, talent." },
  { to: "/insights", icon: FiZap, title: "Insights", desc: "Auto-generated business insights from the live-filtered catalog." },
  { to: "/reports", icon: FiFileText, title: "Reports", desc: "Board-ready executive summary — export to CSV, Excel, or PDF." },
  { to: "/about", icon: FiDatabase, title: "About Dataset", desc: "Full data quality report — what was cleaned, and how." },
];

export default function Landing() {
  const { data: kpis } = useApiData(() => endpoints.kpis({}), []);

  return (
    <div className="space-y-16 py-4">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl glass-panel-raised px-6 py-14 md:px-14 md:py-20">
        <div
          className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-25 blur-3xl pointer-events-none"
          style={{ background: "var(--color-brand-red)" }}
        />
        <div
          className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full opacity-15 blur-3xl pointer-events-none"
          style={{ background: "var(--color-signal-teal)" }}
        />

        <motion.p
          initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
          className="relative text-xs font-mono uppercase tracking-[0.25em] mb-4"
          style={{ color: "var(--color-signal-amber)" }}
        >
          Executive Business Intelligence
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.05 }}
          className="relative text-4xl md:text-6xl lg:text-7xl font-display tracking-wide leading-[1.05] max-w-3xl"
          style={{ fontFamily: "var(--font-display)", color: "var(--color-text-primary)" }}
        >
          The Netflix catalog, read like a board deck.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
          className="relative text-base md:text-lg mt-5 max-w-xl"
          style={{ color: "var(--color-text-secondary)" }}
        >
          8,807 titles, 122 countries, and a decade of release history — turned into the KPIs, trends, and recommendations a content strategy lead would actually bring to a leadership review.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.15 }}
          className="relative flex flex-wrap gap-3 mt-8"
        >
          <Link
            to="/dashboard"
            className="flex items-center gap-2 text-sm font-medium px-5 py-3 rounded-xl transition-transform hover:scale-[1.02]"
            style={{ background: "var(--color-brand-red)", color: "#fff" }}
          >
            Open Dashboard <FiArrowRight />
          </Link>
          <Link
            to="/analytics"
            className="flex items-center gap-2 text-sm font-medium px-5 py-3 rounded-xl border transition-colors hover:bg-white/5"
            style={{ borderColor: "var(--color-border-strong)", color: "var(--color-text-primary)" }}
          >
            Explore Analytics
          </Link>
        </motion.div>

        {/* Quick stat strip */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.25 }}
          className="relative grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 pt-8 border-t"
          style={{ borderColor: "var(--color-border-soft)" }}
        >
          <Stat label="Total Titles" value={kpis?.totalTitles} />
          <Stat label="Countries" value={kpis?.totalCountries} />
          <Stat label="Directors" value={kpis?.totalDirectors} />
          <Stat label="Latest Release" value={kpis?.latestReleaseYear} noAnim />
        </motion.div>
      </section>

      {/* What's inside */}
      <section>
        <p className="text-xs font-mono uppercase tracking-[0.2em] mb-2" style={{ color: "var(--color-signal-amber)" }}>
          Inside the Dashboard
        </p>
        <h2 className="text-2xl md:text-3xl font-semibold mb-8" style={{ color: "var(--color-text-primary)" }}>
          Five views, one dataset.
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {FEATURES.map(({ to, icon: Icon, title, desc }, i) => (
            <Link key={to} to={to}>
              <GlassCard delay={i * 0.05} className="p-5 h-full hover:border-white/20 transition-colors group">
                <Icon size={20} style={{ color: "var(--color-brand-red)" }} className="mb-3" />
                <h3 className="font-semibold text-sm mb-1.5 flex items-center gap-1.5" style={{ color: "var(--color-text-primary)" }}>
                  {title}
                  <FiArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </h3>
                <p className="text-xs leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>{desc}</p>
              </GlassCard>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function Stat({ label, value, noAnim = false }) {
  return (
    <div>
      <div className="text-2xl md:text-3xl font-display" style={{ fontFamily: "var(--font-display)", color: "var(--color-text-primary)" }}>
        {value == null ? "—" : noAnim ? value : <AnimatedCounter value={value} />}
      </div>
      <p className="text-xs font-mono uppercase tracking-wide mt-1" style={{ color: "var(--color-text-tertiary)" }}>{label}</p>
    </div>
  );
}
