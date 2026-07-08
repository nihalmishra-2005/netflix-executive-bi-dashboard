import { FiFilm, FiTv, FiUsers, FiGlobe, FiClock, FiCalendar, FiAward, FiLayers } from "react-icons/fi";
import { useFilters } from "../context/FilterContext";
import useApiData from "../hooks/useApiData";
import { endpoints } from "../api/client";
import KPICard from "../components/ui/KPICard";
import LoadingSkeleton from "../components/ui/LoadingSkeleton";
import SectionHeader from "../components/ui/SectionHeader";
import TypeDistributionChart from "../components/charts/TypeDistributionChart";
import TopGenresChart from "../components/charts/TopGenresChart";
import YearlyGrowthChart from "../components/charts/YearlyGrowthChart";
import CountryDistributionChart from "../components/charts/CountryDistributionChart";

export default function Dashboard() {
  const { filters, updateFilter } = useFilters();
  const { data: kpis, loading } = useApiData(() => endpoints.kpis(filters), [JSON.stringify(filters)]);

  const cards = kpis
    ? [
        { icon: <FiLayers />, label: "Total Titles", value: kpis.totalTitles, accent: "red" },
        { icon: <FiFilm />, label: "Total Movies", value: kpis.totalMovies, accent: "amber" },
        { icon: <FiTv />, label: "Total TV Shows", value: kpis.totalTVShows, accent: "teal" },
        { icon: <FiUsers />, label: "Total Directors", value: kpis.totalDirectors, accent: "violet" },
        { icon: <FiGlobe />, label: "Total Countries", value: kpis.totalCountries, accent: "red" },
        { icon: <FiClock />, label: "Avg Movie Duration", value: kpis.avgMovieDuration, suffix: " min", accent: "amber" },
        { icon: <FiCalendar />, label: "Latest Release Year", value: kpis.latestReleaseYear, accent: "teal" },
        { icon: <FiAward />, label: "Most Popular Rating", value: kpis.mostPopularRating, isString: true, accent: "violet" },
      ]
    : [];

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-mono uppercase tracking-[0.2em] mb-1.5" style={{ color: "var(--color-signal-amber)" }}>
          Executive Overview
        </p>
        <h1 className="text-3xl md:text-4xl font-display tracking-wide" style={{ fontFamily: "var(--font-display)", color: "var(--color-text-primary)" }}>
          Netflix Catalog Dashboard
        </h1>
        <p className="text-sm mt-2 max-w-2xl" style={{ color: "var(--color-text-secondary)" }}>
          Real-time snapshot of the global content catalog — 8,807 titles across 122 countries, refreshed against the latest processed dataset.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {loading || !kpis
          ? Array.from({ length: 8 }).map((_, i) => <LoadingSkeleton key={i} variant="card" />)
          : cards.map((c, i) => <KPICard key={c.label} {...c} delay={i * 0.05} />)}
      </div>

      <div>
        <SectionHeader eyebrow="Headline Analytics" title="Content Overview" description="The four metrics executives check first — content mix, genre concentration, growth trajectory, and market footprint." />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <TypeDistributionChart filters={filters} />
          <TopGenresChart filters={filters} />
          <YearlyGrowthChart filters={filters} />
          <CountryDistributionChart filters={filters} onSelectCountry={(c) => updateFilter("country", c)} />
        </div>
      </div>
    </div>
  );
}
