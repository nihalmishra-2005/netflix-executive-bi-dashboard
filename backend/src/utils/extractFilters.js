/**
 * Normalizes the filter query params accepted across every analytics
 * endpoint, so controllers don't each re-implement this parsing.
 * Example: GET /api/analytics/top-genres?country=India&yearFrom=2015
 */
function extractFilters(req) {
  const { country, genre, rating, director, contentType, yearFrom, yearTo, durationMin, durationMax, search } = req.query;
  return { country, genre, rating, director, contentType, yearFrom, yearTo, durationMin, durationMax, search };
}

module.exports = extractFilters;
