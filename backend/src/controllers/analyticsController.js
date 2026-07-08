const { getRepository } = require("../repositories");
const asyncHandler = require("../utils/asyncHandler");
const extractFilters = require("../utils/extractFilters");

const wrap = (fn) =>
  asyncHandler(async (req, res) => {
    const data = await fn(getRepository(), extractFilters(req), req.query);
    res.json({ success: true, data });
  });

// 1. GET /api/analytics/type-distribution — Movies vs TV Shows (donut)
exports.getTypeDistribution = wrap((repo, f) => repo.getTypeDistribution(f));

// 2. GET /api/analytics/top-genres — Top 10 Genres (bar)
exports.getTopGenres = wrap((repo, f, q) => repo.getTopGenres(f, Number(q.limit) || 10));

// 3. GET /api/analytics/country-distribution — for world map
exports.getCountryDistribution = wrap((repo, f) => repo.getCountryDistribution(f));

// 4. GET /api/analytics/yearly-growth — Year-wise content growth (line)
exports.getYearlyGrowth = wrap((repo, f) => repo.getYearlyGrowth(f));

// 5. GET /api/analytics/ratings-distribution — Ratings (pie)
exports.getRatingsDistribution = wrap((repo, f) => repo.getRatingsDistribution(f));

// 6. GET /api/analytics/duration-histogram — Duration analysis
exports.getDurationHistogram = wrap((repo, f) => repo.getDurationHistogram(f));

// 7. GET /api/analytics/top-directors — Director-wise analysis
exports.getTopDirectors = wrap((repo, f, q) => repo.getTopDirectors(f, Number(q.limit) || 10));

// 8. GET /api/analytics/release-trend — Movies vs TV Shows over time
exports.getReleaseTrend = wrap((repo, f) => repo.getReleaseTrend(f));

// 9. GET /api/analytics/country-genre-heatmap
exports.getCountryGenreHeatmap = wrap((repo, f, q) => repo.getCountryGenreHeatmap(f, Number(q.topN) || 8));

// 10. GET /api/analytics/top-countries — Top Producing Countries
exports.getTopProducingCountries = wrap((repo, f, q) => repo.getTopProducingCountries(f, Number(q.limit) || 10));

// 11. GET /api/analytics/avg-duration-by-genre
exports.getAvgDurationByGenre = wrap((repo, f) => repo.getAvgDurationByGenre(f));

// 12. GET /api/analytics/rating-vs-type
exports.getRatingVsType = wrap((repo, f) => repo.getRatingVsType(f));

// 13 & 14. GET /api/analytics/content-added-per-year?type=Movie|TV Show
exports.getContentAddedPerYear = wrap((repo, f, q) => repo.getContentAddedPerYear(f, q.type || "Movie"));

// 15. GET /api/analytics/monthly-addition-trend
exports.getMonthlyAdditionTrend = wrap((repo, f) => repo.getMonthlyAdditionTrend(f));

// GET /api/analytics/filter-options — populates the filter panel dropdowns
exports.getFilterOptions = wrap((repo) => repo.getFilterOptions());
