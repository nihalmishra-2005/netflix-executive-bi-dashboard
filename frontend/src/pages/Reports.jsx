import { useMemo } from "react";
import { motion } from "framer-motion";
import { FiDownload, FiPrinter, FiFileText, FiTrendingUp, FiTarget, FiCompass, FiZap } from "react-icons/fi";
import { useFilters } from "../context/FilterContext";
import useApiData from "../hooks/useApiData";
import { endpoints } from "../api/client";
import GlassCard from "../components/ui/GlassCard";
import SectionHeader from "../components/ui/SectionHeader";
import LoadingSkeleton from "../components/ui/LoadingSkeleton";
import { exportCSV, exportExcel, printReport } from "../utils/export";

export default function Reports() {
  const { filters } = useFilters();

  const { data: kpis, loading: l1 } = useApiData(() => endpoints.kpis(filters), [JSON.stringify(filters)]);
  const { data: insights, loading: l2 } = useApiData(() => endpoints.insights(filters), [JSON.stringify(filters)]);
  const { data: topCountries, loading: l3 } = useApiData(() => endpoints.topCountries(filters, 5), [JSON.stringify(filters)]);
  const { data: topGenres, loading: l4 } = useApiData(() => endpoints.topGenres(filters, 5), [JSON.stringify(filters)]);
  const { data: yearlyGrowth, loading: l5 } = useApiData(() => endpoints.yearlyGrowth(filters), [JSON.stringify(filters)]);
  const { data: typeDistribution, loading: l6 } = useApiData(() => endpoints.typeDistribution(filters), [JSON.stringify(filters)]);

  const loading = l1 || l2 || l3 || l4 || l5 || l6;

  const growthWindow = useMemo(() => {
    if (!yearlyGrowth?.length) return null;
    const recent = yearlyGrowth.slice(-6);
    const first = recent[0], last = recent[recent.length - 1];
    const pctChange = first.count ? (((last.count - first.count) / first.count) * 100).toFixed(0) : 0;
    return { first, last, pctChange };
  }, [yearlyGrowth]);

  async function handleExportData(format) {
    const res = await endpoints.titles(filters, { page: 1, limit: 10000, sortBy: "release_year", sortOrder: "desc" });
    const rows = (res.data.data || []).map((t) => ({
      title: t.title,
      type: t.type,
      release_year: t.release_year,
      rating: t.rating,
      primary_country: t.primary_country,
      genres: t.genres,
      directors: t.directors_list,
      duration_minutes: t.duration_minutes,
      duration_seasons: t.duration_seasons,
      date_added: t.date_added_iso,
    }));
    if (format === "csv") exportCSV(rows, "netflix-executive-report.csv");
    if (format === "excel") exportExcel(rows, "netflix-executive-report.xls", "Executive Report");
  }

  return (
    <div className="space-y-8" id="executive-report">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 print:hidden">
        <div>
          <p className="text-xs font-mono uppercase tracking-[0.2em] mb-1.5" style={{ color: "var(--color-signal-amber)" }}>
            Board-Ready Summary
          </p>
          <h1 className="text-3xl md:text-4xl font-display tracking-wide" style={{ fontFamily: "var(--font-display)", color: "var(--color-text-primary)" }}>
            Executive Report
          </h1>
          <p className="text-sm mt-2 max-w-2xl" style={{ color: "var(--color-text-secondary)" }}>
            A synthesized view of catalog strategy, generated from the current filter scope — built for a five-minute leadership read.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <ExportButton icon={<FiDownload />} label="Export CSV" onClick={() => handleExportData("csv")} />
          <ExportButton icon={<FiFileText />} label="Download Excel" onClick={() => handleExportData("excel")} />
          <ExportButton icon={<FiPrinter />} label="Print / Save PDF" onClick={printReport} accent />
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {Array.from({ length: 4 }).map((_, i) => <LoadingSkeleton key={i} variant="chart" />)}
        </div>
      ) : (
        <>
          {/* Key Findings */}
          <ReportSection icon={<FiZap />} eyebrow="01" title="Key Findings" accent="var(--color-brand-red)">
            <ul className="space-y-2.5 text-sm" style={{ color: "var(--color-text-secondary)" }}>
              <li><b style={{ color: "var(--color-text-primary)" }}>{kpis.totalTitles.toLocaleString()} titles</b> span the catalog — {kpis.totalMovies.toLocaleString()} movies and {kpis.totalTVShows.toLocaleString()} TV shows across {kpis.totalCountries} countries.</li>
              <li><b style={{ color: "var(--color-text-primary)" }}>{topCountries[0]?.country}</b> is the dominant content market with {topCountries[0]?.count.toLocaleString()} titles, roughly {((topCountries[0]?.count / kpis.totalTitles) * 100).toFixed(0)}% of the current scope.</li>
              <li><b style={{ color: "var(--color-text-primary)" }}>{topGenres[0]?.genre}</b> leads genre production ({topGenres[0]?.count.toLocaleString()} titles), followed by {topGenres[1]?.genre} and {topGenres[2]?.genre}.</li>
              <li>The most common content rating is <b style={{ color: "var(--color-text-primary)" }}>{kpis.mostPopularRating}</b>, and average movie runtime sits at <b style={{ color: "var(--color-text-primary)" }}>{kpis.avgMovieDuration} minutes</b>.</li>
            </ul>
          </ReportSection>

          {/* Growth Trends */}
          <ReportSection icon={<FiTrendingUp />} eyebrow="02" title="Growth Trends" accent="var(--color-signal-teal)">
            <p className="text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
              {growthWindow && (
                <>Across the last 6 release years in scope ({growthWindow.first.year}–{growthWindow.last.year}), annual title output moved from{" "}
                <b style={{ color: "var(--color-text-primary)" }}>{growthWindow.first.count}</b> to{" "}
                <b style={{ color: "var(--color-text-primary)" }}>{growthWindow.last.count}</b> titles
                ({growthWindow.pctChange >= 0 ? "+" : ""}{growthWindow.pctChange}%). Content mix currently stands at{" "}
                <b style={{ color: "var(--color-text-primary)" }}>{typeDistribution.find(t=>t.name==="Movies")?.value} movies</b> vs{" "}
                <b style={{ color: "var(--color-text-primary)" }}>{typeDistribution.find(t=>t.name==="TV Shows")?.value} TV shows</b>, a signal of where recent production investment has concentrated.</>
              )}
            </p>
          </ReportSection>

          {/* Market Analysis */}
          <ReportSection icon={<FiCompass />} eyebrow="03" title="Market Analysis" accent="var(--color-signal-violet)">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-mono uppercase tracking-wide mb-2" style={{ color: "var(--color-text-tertiary)" }}>Top 5 Markets</p>
                <ol className="space-y-1.5 text-sm" style={{ color: "var(--color-text-secondary)" }}>
                  {topCountries.map((c, i) => (
                    <li key={c.country} className="flex justify-between">
                      <span>{i + 1}. {c.country}</span>
                      <span className="font-mono" style={{ color: "var(--color-text-primary)" }}>{c.count}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-wide mb-2" style={{ color: "var(--color-text-tertiary)" }}>Top 5 Genres</p>
                <ol className="space-y-1.5 text-sm" style={{ color: "var(--color-text-secondary)" }}>
                  {topGenres.map((g, i) => (
                    <li key={g.genre} className="flex justify-between">
                      <span>{i + 1}. {g.genre}</span>
                      <span className="font-mono" style={{ color: "var(--color-text-primary)" }}>{g.count}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </ReportSection>

          {/* Business Opportunities & Recommendations (from insights engine) */}
          <ReportSection icon={<FiTarget />} eyebrow="04" title="Business Opportunities & Recommendations" accent="var(--color-signal-amber)">
            <div className="space-y-3">
              {insights.map((ins) => (
                <div key={ins.category} className="pb-3 border-b last:border-0" style={{ borderColor: "var(--color-border-soft)" }}>
                  <p className="text-xs font-mono uppercase tracking-wide mb-1" style={{ color: "var(--color-signal-amber)" }}>{ins.category}</p>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>{ins.insight}</p>
                </div>
              ))}
            </div>
          </ReportSection>

          {/* Future Predictions & Strategic Decisions */}
          <ReportSection icon={<FiTrendingUp />} eyebrow="05" title="Future Predictions & Strategic Decisions" accent="var(--color-brand-red)">
            <ul className="space-y-2.5 text-sm" style={{ color: "var(--color-text-secondary)" }}>
              <li>If the current {growthWindow?.pctChange >= 0 ? "growth" : "contraction"} trajectory holds, expect continued output concentration in {topCountries[0]?.country} and {topGenres[0]?.genre} — worth monitoring for over-reliance risk.</li>
              <li>Markets outside the top 5 (currently {kpis.totalCountries - 5} countries) represent expansion headroom, particularly where regional genre demand data suggests underserved audiences.</li>
              <li>Recommended strategic decision: maintain core-market investment while piloting original productions in 2–3 adjacent high-population markets not yet in the top 5, tracked against engagement rather than volume.</li>
            </ul>
          </ReportSection>
        </>
      )}
    </div>
  );
}

function ReportSection({ icon, eyebrow, title, accent, children }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
      <GlassCard raised className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{ background: `${accent}22`, color: accent }}>
            {icon}
          </div>
          <div>
            <p className="text-[10px] font-mono uppercase tracking-wider" style={{ color: "var(--color-text-tertiary)" }}>Section {eyebrow}</p>
            <h2 className="text-lg font-semibold" style={{ color: "var(--color-text-primary)" }}>{title}</h2>
          </div>
        </div>
        {children}
      </GlassCard>
    </motion.div>
  );
}

function ExportButton({ icon, label, onClick, accent = false }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 text-sm px-4 py-2 rounded-lg border transition-colors"
      style={{
        borderColor: accent ? "var(--color-brand-red)" : "var(--color-border-strong)",
        background: accent ? "rgba(229,9,20,0.12)" : "rgba(255,255,255,0.03)",
        color: accent ? "#fff" : "var(--color-text-secondary)",
      }}
    >
      {icon} {label}
    </button>
  );
}
