/**
 * buildFilterPredicate
 * ---------------------
 * Single source of truth for what a "filter" means across the dashboard.
 * Used by the in-memory repository directly as a JS predicate, and
 * mirrored by buildMongoMatchStage() as a MongoDB $match stage —
 * keeping both repository implementations semantically identical.
 *
 * Supported filters (all optional):
 *   country, genre, rating, director, contentType ("Movie"|"TV Show")
 *   yearFrom, yearTo        -> release_year range
 *   durationMin, durationMax -> duration_minutes range (movies only)
 *   search                  -> case-insensitive title substring match
 */
function buildFilterPredicate(filters = {}) {
  const {
    country, genre, rating, director, contentType,
    yearFrom, yearTo, durationMin, durationMax, search,
  } = filters;

  return (doc) => {
    if (contentType && doc.type !== contentType) return false;
    if (country && !doc.countries.includes(country)) return false;
    if (genre && !doc.genres.includes(genre)) return false;
    if (rating && doc.rating !== rating) return false;
    if (director && !doc.directors_list.includes(director)) return false;
    if (yearFrom && doc.release_year < Number(yearFrom)) return false;
    if (yearTo && doc.release_year > Number(yearTo)) return false;
    if (durationMin && (doc.duration_minutes ?? -Infinity) < Number(durationMin)) return false;
    if (durationMax && (doc.duration_minutes ?? Infinity) > Number(durationMax)) return false;
    if (search && !doc.title.toLowerCase().includes(String(search).toLowerCase())) return false;
    return true;
  };
}

function buildMongoMatchStage(filters = {}) {
  const {
    country, genre, rating, director, contentType,
    yearFrom, yearTo, durationMin, durationMax, search,
  } = filters;

  const match = {};
  if (contentType) match.type = contentType;
  if (country) match.countries = country;
  if (genre) match.genres = genre;
  if (rating) match.rating = rating;
  if (director) match.directors_list = director;
  if (yearFrom || yearTo) {
    match.release_year = {};
    if (yearFrom) match.release_year.$gte = Number(yearFrom);
    if (yearTo) match.release_year.$lte = Number(yearTo);
  }
  if (durationMin || durationMax) {
    match.duration_minutes = {};
    if (durationMin) match.duration_minutes.$gte = Number(durationMin);
    if (durationMax) match.duration_minutes.$lte = Number(durationMax);
  }
  if (search) match.title = { $regex: String(search), $options: "i" };
  return match;
}

module.exports = { buildFilterPredicate, buildMongoMatchStage };
