import axios from "axios";

// Vite dev server proxies /api -> http://localhost:5000 (see vite.config.js).
// In production, set VITE_API_URL to the deployed backend origin.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
  timeout: 15000,
});

// Strips undefined/empty filter values so we don't send noisy query params
function cleanParams(params = {}) {
  return Object.fromEntries(
    Object.entries(params).filter(([, v]) => v !== undefined && v !== null && v !== "")
  );
}

export const endpoints = {
  kpis: (filters) => api.get("/kpis", { params: cleanParams(filters) }),
  filterOptions: () => api.get("/analytics/filter-options"),
  typeDistribution: (filters) => api.get("/analytics/type-distribution", { params: cleanParams(filters) }),
  topGenres: (filters, limit = 10) => api.get("/analytics/top-genres", { params: cleanParams({ ...filters, limit }) }),
  countryDistribution: (filters) => api.get("/analytics/country-distribution", { params: cleanParams(filters) }),
  yearlyGrowth: (filters) => api.get("/analytics/yearly-growth", { params: cleanParams(filters) }),
  ratingsDistribution: (filters) => api.get("/analytics/ratings-distribution", { params: cleanParams(filters) }),
  durationHistogram: (filters) => api.get("/analytics/duration-histogram", { params: cleanParams(filters) }),
  topDirectors: (filters, limit = 10) => api.get("/analytics/top-directors", { params: cleanParams({ ...filters, limit }) }),
  releaseTrend: (filters) => api.get("/analytics/release-trend", { params: cleanParams(filters) }),
  countryGenreHeatmap: (filters, topN = 8) => api.get("/analytics/country-genre-heatmap", { params: cleanParams({ ...filters, topN }) }),
  topCountries: (filters, limit = 10) => api.get("/analytics/top-countries", { params: cleanParams({ ...filters, limit }) }),
  avgDurationByGenre: (filters) => api.get("/analytics/avg-duration-by-genre", { params: cleanParams(filters) }),
  ratingVsType: (filters) => api.get("/analytics/rating-vs-type", { params: cleanParams(filters) }),
  contentAddedPerYear: (filters, type) => api.get("/analytics/content-added-per-year", { params: cleanParams({ ...filters, type }) }),
  monthlyAdditionTrend: (filters) => api.get("/analytics/monthly-addition-trend", { params: cleanParams(filters) }),
  titles: (filters, pagination) => api.get("/titles", { params: cleanParams({ ...filters, ...pagination }) }),
  insights: (filters) => api.get("/insights", { params: cleanParams(filters) }),
};

export default api;
