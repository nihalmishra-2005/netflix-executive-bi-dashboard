import { FiDatabase, FiCheckCircle, FiAlertTriangle, FiGitBranch } from "react-icons/fi";
import GlassCard from "../components/ui/GlassCard";
import SectionHeader from "../components/ui/SectionHeader";

const SCHEMA = [
  { field: "show_id", desc: "Unique identifier for each title (source key)" },
  { field: "type", desc: "Movie or TV Show" },
  { field: "title", desc: "Title name" },
  { field: "director", desc: "Director(s), comma-separated in source" },
  { field: "cast", desc: "Lead cast members, comma-separated in source" },
  { field: "country", desc: "Production country/countries" },
  { field: "date_added", desc: "Date the title was added to the platform catalog" },
  { field: "release_year", desc: "Original release year" },
  { field: "rating", desc: "Content rating (e.g. TV-MA, PG-13)" },
  { field: "duration", desc: "Runtime in minutes (movies) or season count (TV shows)" },
  { field: "listed_in", desc: "Genre categories, comma-separated in source" },
  { field: "description", desc: "Short synopsis" },
];

const DERIVED = [
  { field: "genres / countries / directors_list / cast_list", desc: "Multi-value source strings split into clean arrays" },
  { field: "primary_country", desc: "First listed country — used for single-attribution views (e.g. heatmap)" },
  { field: "duration_minutes / duration_seasons", desc: "Duration split by content type into comparable numeric fields" },
  { field: "year_added / month_added", desc: "Parsed from date_added for time-series addition trends" },
  { field: "decade", desc: "Release year rounded down to the decade" },
];

export default function AboutDataset() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-mono uppercase tracking-[0.2em] mb-1.5" style={{ color: "var(--color-signal-amber)" }}>
          Methodology
        </p>
        <h1 className="text-3xl md:text-4xl font-display tracking-wide" style={{ fontFamily: "var(--font-display)", color: "var(--color-text-primary)" }}>
          About the Dataset
        </h1>
        <p className="text-sm mt-2 max-w-2xl" style={{ color: "var(--color-text-secondary)" }}>
          Full transparency on data provenance, cleaning steps, and known limitations — because a BI dashboard is only as trustworthy as its data pipeline.
        </p>
      </div>

      <GlassCard raised className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <FiDatabase style={{ color: "var(--color-signal-teal)" }} size={20} />
          <h2 className="text-lg font-semibold" style={{ color: "var(--color-text-primary)" }}>Source</h2>
        </div>
        <p className="text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
          <b style={{ color: "var(--color-text-primary)" }}>Netflix Movies and TV Shows</b> dataset, publicly published on Kaggle.
          8,807 rows × 12 columns, listing titles available on Netflix as of the dataset's September 2021 snapshot.
          This is a point-in-time catalog export, not a live feed — treat KPIs here as a historical snapshot rather than today's live catalog.
        </p>
      </GlassCard>

      <div>
        <SectionHeader eyebrow="Raw Schema" title="Source Columns (as published)" />
        <GlassCard className="p-5 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left border-b" style={{ borderColor: "var(--color-border-soft)" }}>
                <th className="pb-2 pr-4 font-mono text-xs uppercase tracking-wide" style={{ color: "var(--color-text-tertiary)" }}>Field</th>
                <th className="pb-2 font-mono text-xs uppercase tracking-wide" style={{ color: "var(--color-text-tertiary)" }}>Description</th>
              </tr>
            </thead>
            <tbody>
              {SCHEMA.map((row) => (
                <tr key={row.field} className="border-b last:border-0" style={{ borderColor: "var(--color-border-soft)" }}>
                  <td className="py-2 pr-4 font-mono text-xs whitespace-nowrap" style={{ color: "var(--color-signal-amber)" }}>{row.field}</td>
                  <td className="py-2" style={{ color: "var(--color-text-secondary)" }}>{row.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </GlassCard>
      </div>

      <div>
        <SectionHeader eyebrow="Processing" title="Derived Fields (added by the cleaning pipeline)" />
        <GlassCard className="p-5 overflow-x-auto">
          <table className="w-full text-sm">
            <tbody>
              {DERIVED.map((row) => (
                <tr key={row.field} className="border-b last:border-0" style={{ borderColor: "var(--color-border-soft)" }}>
                  <td className="py-2 pr-4 font-mono text-xs whitespace-nowrap align-top" style={{ color: "var(--color-signal-teal)" }}>{row.field}</td>
                  <td className="py-2" style={{ color: "var(--color-text-secondary)" }}>{row.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </GlassCard>
      </div>

      <div>
        <SectionHeader eyebrow="Data Quality Report" title="What the Cleaning Pipeline Found & Fixed" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <GlassCard className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <FiAlertTriangle style={{ color: "var(--color-signal-amber)" }} />
              <h3 className="font-semibold text-sm" style={{ color: "var(--color-text-primary)" }}>Missing Values (imputed, not dropped)</h3>
            </div>
            <ul className="space-y-1.5 text-sm font-mono" style={{ color: "var(--color-text-secondary)" }}>
              <li className="flex justify-between"><span>director</span><span>2,634 rows (30%) → "Not Specified"</span></li>
              <li className="flex justify-between"><span>country</span><span>831 rows (9%) → "Not Specified"</span></li>
              <li className="flex justify-between"><span>cast</span><span>825 rows (9%) → "Not Specified"</span></li>
              <li className="flex justify-between"><span>date_added</span><span>10 rows → null (excluded from time-series)</span></li>
              <li className="flex justify-between"><span>rating</span><span>4 rows → "Not Rated" (after defect fix below)</span></li>
            </ul>
          </GlassCard>

          <GlassCard className="p-5">
            <div className="flex items-center gap-2 mb-3">
              <FiGitBranch style={{ color: "var(--color-brand-red)" }} />
              <h3 className="font-semibold text-sm" style={{ color: "var(--color-text-primary)" }}>Structural Defect Found & Repaired</h3>
            </div>
            <p className="text-sm leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>
              3 rows (all Louis C.K. comedy specials) had their <span className="font-mono" style={{ color: "var(--color-signal-amber)" }}>duration</span> value
              shifted into the <span className="font-mono" style={{ color: "var(--color-signal-amber)" }}>rating</span> column at source
              (e.g. rating = <span className="font-mono">"74 min"</span>, duration = empty) — a classic column-shift caused by a blank
              rating field upstream. Detected via regex pattern match on the rating column and corrected before aggregation, preventing
              corruption of both the Ratings Distribution and Duration Analysis charts.
            </p>
          </GlassCard>

          <GlassCard className="p-5 md:col-span-2">
            <div className="flex items-center gap-2 mb-3">
              <FiCheckCircle style={{ color: "var(--color-signal-teal)" }} />
              <h3 className="font-semibold text-sm" style={{ color: "var(--color-text-primary)" }}>Validation Checks Passed</h3>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm" style={{ color: "var(--color-text-secondary)" }}>
              <li>✓ Zero duplicate rows (checked on title + type + release_year + director)</li>
              <li>✓ All 8,807 source rows retained (imputation over deletion)</li>
              <li>✓ 15 distinct rating values, no residual shifted-column contamination</li>
              <li>✓ Movie duration range: 3–312 minutes (sanity-checked against outliers)</li>
              <li>✓ 122 unique countries, 4,993 unique directors after array normalization</li>
              <li>✓ Release year range: 1925–2021, no invalid/future years</li>
            </ul>
          </GlassCard>
        </div>
      </div>

      <GlassCard className="p-5">
        <h3 className="font-semibold text-sm mb-2" style={{ color: "var(--color-text-primary)" }}>Limitations & Honest Caveats</h3>
        <ul className="space-y-1.5 text-sm" style={{ color: "var(--color-text-secondary)" }}>
          <li>• This is a 2021 snapshot — it does not reflect Netflix's current live catalog or recent additions/removals.</li>
          <li>• "Country" reflects production/listing metadata, not viewership or licensing-territory availability.</li>
          <li>• No viewership, rating-score, or revenue data is included — all insights here are catalog-composition insights, not performance insights.</li>
        </ul>
      </GlassCard>
    </div>
  );
}
