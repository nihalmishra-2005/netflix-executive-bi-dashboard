import { useFilters } from "../context/FilterContext";
import FilterPanel from "../components/filters/FilterPanel";
import SectionHeader from "../components/ui/SectionHeader";

import TypeDistributionChart from "../components/charts/TypeDistributionChart";
import TopGenresChart from "../components/charts/TopGenresChart";
import CountryDistributionChart from "../components/charts/CountryDistributionChart";
import YearlyGrowthChart from "../components/charts/YearlyGrowthChart";
import RatingsDistributionChart from "../components/charts/RatingsDistributionChart";
import DurationHistogramChart from "../components/charts/DurationHistogramChart";
import TopDirectorsChart from "../components/charts/TopDirectorsChart";
import ReleaseTrendChart from "../components/charts/ReleaseTrendChart";
import CountryGenreHeatmap from "../components/charts/CountryGenreHeatmap";
import TopProducingCountriesChart from "../components/charts/TopProducingCountriesChart";
import AvgDurationByGenreChart from "../components/charts/AvgDurationByGenreChart";
import RatingVsTypeChart from "../components/charts/RatingVsTypeChart";
import ContentAddedPerYearChart from "../components/charts/ContentAddedPerYearChart";
import MonthlyAdditionTrendChart from "../components/charts/MonthlyAdditionTrendChart";

export default function Analytics() {
  const { filters, updateFilter } = useFilters();

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-mono uppercase tracking-[0.2em] mb-1.5" style={{ color: "var(--color-signal-amber)" }}>
          Deep Dive
        </p>
        <h1 className="text-3xl md:text-4xl font-display tracking-wide" style={{ fontFamily: "var(--font-display)", color: "var(--color-text-primary)" }}>
          Analytics
        </h1>
        <p className="text-sm mt-2 max-w-2xl" style={{ color: "var(--color-text-secondary)" }}>
          Filter the entire catalog below — every chart on this page responds live to your selections.
        </p>
      </div>

      <FilterPanel />

      <div>
        <SectionHeader eyebrow="01 — Composition" title="Content Mix & Genre" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-8">
          <TypeDistributionChart filters={filters} />
          <TopGenresChart filters={filters} />
        </div>
      </div>

      <div>
        <SectionHeader eyebrow="02 — Global Footprint" title="Geography & Cross-Market Strategy" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-8">
          <CountryDistributionChart filters={filters} onSelectCountry={(c) => updateFilter("country", c)} />
          <TopProducingCountriesChart filters={filters} />
        </div>
        <div className="mb-8">
          <CountryGenreHeatmap filters={filters} />
        </div>
      </div>

      <div>
        <SectionHeader eyebrow="03 — Growth & Trends" title="Release & Acquisition Trends Over Time" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-8">
          <YearlyGrowthChart filters={filters} />
          <ReleaseTrendChart filters={filters} />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-8">
          <ContentAddedPerYearChart filters={filters} />
          <MonthlyAdditionTrendChart filters={filters} />
        </div>
      </div>

      <div>
        <SectionHeader eyebrow="04 — Ratings & Duration" title="Audience Rating & Runtime Analysis" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-8">
          <RatingsDistributionChart filters={filters} />
          <DurationHistogramChart filters={filters} />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-8">
          <AvgDurationByGenreChart filters={filters} />
          <RatingVsTypeChart filters={filters} />
        </div>
      </div>

      <div>
        <SectionHeader eyebrow="05 — Talent" title="Director-wise Analysis" />
        <div className="mb-4">
          <TopDirectorsChart filters={filters} />
        </div>
      </div>
    </div>
  );
}
