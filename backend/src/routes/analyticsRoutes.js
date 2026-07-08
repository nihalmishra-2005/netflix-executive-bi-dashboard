const express = require("express");
const router = express.Router();
const c = require("../controllers/analyticsController");

router.get("/filter-options", c.getFilterOptions);
router.get("/type-distribution", c.getTypeDistribution);
router.get("/top-genres", c.getTopGenres);
router.get("/country-distribution", c.getCountryDistribution);
router.get("/yearly-growth", c.getYearlyGrowth);
router.get("/ratings-distribution", c.getRatingsDistribution);
router.get("/duration-histogram", c.getDurationHistogram);
router.get("/top-directors", c.getTopDirectors);
router.get("/release-trend", c.getReleaseTrend);
router.get("/country-genre-heatmap", c.getCountryGenreHeatmap);
router.get("/top-countries", c.getTopProducingCountries);
router.get("/avg-duration-by-genre", c.getAvgDurationByGenre);
router.get("/rating-vs-type", c.getRatingVsType);
router.get("/content-added-per-year", c.getContentAddedPerYear);
router.get("/monthly-addition-trend", c.getMonthlyAdditionTrend);

module.exports = router;
