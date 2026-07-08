import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiFilter, FiX, FiRotateCcw, FiSearch } from "react-icons/fi";
import useApiData from "../../hooks/useApiData";
import { endpoints } from "../../api/client";
import { useFilters } from "../../context/FilterContext";
import GlassCard from "../ui/GlassCard";

/**
 * FilterPanel — the single control surface that drives every chart on
 * the Analytics page (and KPIs on Dashboard). Options are populated
 * live from /api/analytics/filter-options rather than hardcoded, so
 * they always match the actual dataset.
 */
export default function FilterPanel() {
  const { filters, updateFilter, resetFilters, activeFilterCount } = useFilters();
  const { data: options } = useApiData(() => endpoints.filterOptions(), []);
  const [open, setOpen] = useState(true);

  const selectClass =
    "w-full text-sm rounded-lg px-3 py-2 bg-white/5 border border-white/10 focus:border-white/25 outline-none transition-colors";
  const labelClass = "text-xs font-mono uppercase tracking-wide mb-1.5 block";

  return (
    <GlassCard className="p-4 mb-6">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between mb-1">
        <div className="flex items-center gap-2">
          <FiFilter style={{ color: "var(--color-brand-red)" }} />
          <span className="font-semibold text-sm" style={{ color: "var(--color-text-primary)" }}>
            Filters
          </span>
          {activeFilterCount > 0 && (
            <span
              className="text-[10px] font-mono px-1.5 py-0.5 rounded-full"
              style={{ background: "var(--color-brand-red)", color: "#fff" }}
            >
              {activeFilterCount}
            </span>
          )}
        </div>
        <span className="text-xs" style={{ color: "var(--color-text-secondary)" }}>
          {open ? "Collapse" : "Expand"}
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="pt-4 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {/* Search by title */}
              <div className="col-span-2">
                <label className={labelClass} style={{ color: "var(--color-text-tertiary)" }}>Search Title</label>
                <div className="relative">
                  <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-sm" style={{ color: "var(--color-text-tertiary)" }} />
                  <input
                    value={filters.search}
                    onChange={(e) => updateFilter("search", e.target.value)}
                    placeholder="e.g. Squid Game"
                    className={`${selectClass} pl-9`}
                    style={{ color: "var(--color-text-primary)" }}
                  />
                </div>
              </div>

              <FilterSelect label="Movie / TV Show" value={filters.contentType} onChange={(v) => updateFilter("contentType", v)}
                options={[{ value: "Movie", label: "Movie" }, { value: "TV Show", label: "TV Show" }]} />

              <FilterSelect label="Country" value={filters.country} onChange={(v) => updateFilter("country", v)}
                options={(options?.countries || []).map((c) => ({ value: c, label: c }))} />

              <FilterSelect label="Genre" value={filters.genre} onChange={(v) => updateFilter("genre", v)}
                options={(options?.genres || []).map((g) => ({ value: g, label: g }))} />

              <FilterSelect label="Rating" value={filters.rating} onChange={(v) => updateFilter("rating", v)}
                options={(options?.ratings || []).map((r) => ({ value: r, label: r }))} />

              <FilterSelect label="Director" value={filters.director} onChange={(v) => updateFilter("director", v)}
                options={(options?.directors || []).slice(0, 300).map((d) => ({ value: d, label: d }))} />

              <FilterSelect label="Release Year From" value={filters.yearFrom} onChange={(v) => updateFilter("yearFrom", v)}
                options={(options?.years || []).map((y) => ({ value: String(y), label: String(y) }))} />

              <FilterSelect label="Release Year To" value={filters.yearTo} onChange={(v) => updateFilter("yearTo", v)}
                options={(options?.years || []).map((y) => ({ value: String(y), label: String(y) }))} />

              <div>
                <label className={labelClass} style={{ color: "var(--color-text-tertiary)" }}>Duration (min)</label>
                <div className="flex gap-1.5">
                  <input type="number" placeholder="Min" value={filters.durationMin} onChange={(e) => updateFilter("durationMin", e.target.value)} className={selectClass} style={{ color: "var(--color-text-primary)" }} />
                  <input type="number" placeholder="Max" value={filters.durationMax} onChange={(e) => updateFilter("durationMax", e.target.value)} className={selectClass} style={{ color: "var(--color-text-primary)" }} />
                </div>
              </div>

              <div className="flex items-end">
                <button
                  onClick={resetFilters}
                  className="w-full flex items-center justify-center gap-1.5 text-sm rounded-lg px-3 py-2 border border-white/10 hover:border-white/25 hover:bg-white/5 transition-colors"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  <FiRotateCcw size={13} /> Reset Filters
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </GlassCard>
  );
}

function FilterSelect({ label, value, onChange, options }) {
  return (
    <div>
      <label className="text-xs font-mono uppercase tracking-wide mb-1.5 block" style={{ color: "var(--color-text-tertiary)" }}>
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full text-sm rounded-lg px-3 py-2 bg-white/5 border border-white/10 focus:border-white/25 outline-none transition-colors"
        style={{ color: value ? "var(--color-text-primary)" : "var(--color-text-tertiary)" }}
      >
        <option value="">All</option>
        {options.map((o) => (
          <option key={o.value} value={o.value} style={{ color: "#000" }}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}
