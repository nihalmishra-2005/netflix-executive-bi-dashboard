const Title = require("../models/Title");
const { buildMongoMatchStage } = require("./filterUtils");

/**
 * MongoRepository
 * -----------------
 * Production data layer. Every method maps directly to a MongoDB
 * aggregation pipeline running server-side — no data is pulled into
 * Node just to be summed/grouped in JS, which is what makes this
 * approach scale past the ~9k rows of the demo dataset.
 */
class MongoRepository {
  async getKPIs(filters) {
    const match = buildMongoMatchStage(filters);
    const [result] = await Title.aggregate([
      { $match: match },
      {
        $facet: {
          totals: [
            {
              $group: {
                _id: null,
                totalTitles: { $sum: 1 },
                totalMovies: { $sum: { $cond: [{ $eq: ["$type", "Movie"] }, 1, 0] } },
                totalTVShows: { $sum: { $cond: [{ $eq: ["$type", "TV Show"] }, 1, 0] } },
                avgMovieDuration: { $avg: "$duration_minutes" },
                latestReleaseYear: { $max: "$release_year" },
              },
            },
          ],
          directors: [
            { $unwind: "$directors_list" },
            { $match: { directors_list: { $ne: "Not Specified" } } },
            { $group: { _id: "$directors_list" } },
            { $count: "count" },
          ],
          countries: [
            { $unwind: "$countries" },
            { $match: { countries: { $ne: "Not Specified" } } },
            { $group: { _id: "$countries" } },
            { $count: "count" },
          ],
          topRating: [
            { $group: { _id: "$rating", count: { $sum: 1 } } },
            { $sort: { count: -1 } },
            { $limit: 1 },
          ],
        },
      },
    ]);

    const totals = result.totals[0] || {};
    return {
      totalTitles: totals.totalTitles || 0,
      totalMovies: totals.totalMovies || 0,
      totalTVShows: totals.totalTVShows || 0,
      totalDirectors: result.directors[0]?.count || 0,
      totalCountries: result.countries[0]?.count || 0,
      avgMovieDuration: Math.round(totals.avgMovieDuration || 0),
      latestReleaseYear: totals.latestReleaseYear || null,
      mostPopularRating: result.topRating[0]?._id || "N/A",
    };
  }

  async getTypeDistribution(filters) {
    const match = buildMongoMatchStage(filters);
    const rows = await Title.aggregate([
      { $match: match },
      { $group: { _id: "$type", value: { $sum: 1 } } },
    ]);
    const map = { Movie: "Movies", "TV Show": "TV Shows" };
    return rows.map((r) => ({ name: map[r._id] || r._id, value: r.value }));
  }

  async getTopGenres(filters, limit = 10) {
    const match = buildMongoMatchStage(filters);
    return Title.aggregate([
      { $match: match },
      { $unwind: "$genres" },
      { $group: { _id: "$genres", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: limit },
      { $project: { _id: 0, genre: "$_id", count: 1 } },
    ]);
  }

  async getCountryDistribution(filters) {
    const match = buildMongoMatchStage(filters);
    return Title.aggregate([
      { $match: match },
      { $unwind: "$countries" },
      { $match: { countries: { $ne: "Not Specified" } } },
      { $group: { _id: "$countries", count: { $sum: 1 } } },
      { $project: { _id: 0, country: "$_id", count: 1 } },
    ]);
  }

  async getYearlyGrowth(filters) {
    const match = buildMongoMatchStage(filters);
    return Title.aggregate([
      { $match: match },
      { $group: { _id: "$release_year", count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
      { $project: { _id: 0, year: "$_id", count: 1 } },
    ]);
  }

  async getRatingsDistribution(filters) {
    const match = buildMongoMatchStage(filters);
    return Title.aggregate([
      { $match: match },
      { $group: { _id: { $ifNull: ["$rating", "Not Rated"] }, count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $project: { _id: 0, rating: "$_id", count: 1 } },
    ]);
  }

  async getDurationHistogram(filters) {
    const match = { ...buildMongoMatchStage(filters), type: "Movie", duration_minutes: { $ne: null } };
    return Title.aggregate([
      { $match: match },
      {
        $bucket: {
          groupBy: "$duration_minutes",
          boundaries: [0, 61, 91, 121, 151, 181, 1000],
          default: "180+",
          output: { count: { $sum: 1 } },
        },
      },
    ]);
  }

  async getTopDirectors(filters, limit = 10) {
    const match = buildMongoMatchStage(filters);
    return Title.aggregate([
      { $match: match },
      { $unwind: "$directors_list" },
      { $match: { directors_list: { $ne: "Not Specified" } } },
      { $group: { _id: "$directors_list", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: limit },
      { $project: { _id: 0, director: "$_id", count: 1 } },
    ]);
  }

  async getReleaseTrend(filters) {
    const match = buildMongoMatchStage(filters);
    const rows = await Title.aggregate([
      { $match: match },
      { $group: { _id: { year: "$release_year", type: "$type" }, count: { $sum: 1 } } },
    ]);
    const byYear = {};
    rows.forEach((r) => {
      const y = r._id.year;
      if (!byYear[y]) byYear[y] = { year: y, Movie: 0, "TV Show": 0 };
      byYear[y][r._id.type] = r.count;
    });
    return Object.values(byYear).sort((a, b) => a.year - b.year);
  }

  async getCountryGenreHeatmap(filters, topN = 8) {
    const match = buildMongoMatchStage(filters);

    const topCountriesAgg = await Title.aggregate([
      { $match: { ...match, primary_country: { $ne: "Not Specified" } } },
      { $group: { _id: "$primary_country", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: topN },
    ]);
    const topCountries = topCountriesAgg.map((c) => c._id);

    const topGenresAgg = await Title.aggregate([
      { $match: match },
      { $unwind: "$genres" },
      { $group: { _id: "$genres", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: topN },
    ]);
    const topGenres = topGenresAgg.map((g) => g._id);

    const matrixRows = await Title.aggregate([
      { $match: { ...match, primary_country: { $in: topCountries } } },
      { $unwind: "$genres" },
      { $match: { genres: { $in: topGenres } } },
      { $group: { _id: { country: "$primary_country", genre: "$genres" }, count: { $sum: 1 } } },
      { $project: { _id: 0, country: "$_id.country", genre: "$_id.genre", count: 1 } },
    ]);

    return { countries: topCountries, genres: topGenres, matrix: matrixRows };
  }

  async getTopProducingCountries(filters, limit = 10) {
    const rows = await this.getCountryDistribution(filters);
    return rows.sort((a, b) => b.count - a.count).slice(0, limit);
  }

  async getAvgDurationByGenre(filters) {
    const match = { ...buildMongoMatchStage(filters), type: "Movie", duration_minutes: { $ne: null } };
    return Title.aggregate([
      { $match: match },
      { $unwind: "$genres" },
      { $group: { _id: "$genres", avgDuration: { $avg: "$duration_minutes" } } },
      { $sort: { avgDuration: -1 } },
      { $limit: 12 },
      { $project: { _id: 0, genre: "$_id", avgDuration: { $round: ["$avgDuration", 0] } } },
    ]);
  }

  async getRatingVsType(filters) {
    const match = buildMongoMatchStage(filters);
    const rows = await Title.aggregate([
      { $match: match },
      { $group: { _id: { rating: { $ifNull: ["$rating", "Not Rated"] }, type: "$type" }, count: { $sum: 1 } } },
    ]);
    const matrix = {};
    rows.forEach((r) => {
      const key = r._id.rating;
      if (!matrix[key]) matrix[key] = { rating: key, Movie: 0, "TV Show": 0 };
      matrix[key][r._id.type] = r.count;
    });
    return Object.values(matrix).sort((a, b) => (b.Movie + b["TV Show"]) - (a.Movie + a["TV Show"]));
  }

  async getMonthlyAdditionTrend(filters) {
    const match = { ...buildMongoMatchStage(filters), year_added: { $ne: null }, month_added: { $ne: null } };
    const rows = await Title.aggregate([
      { $match: match },
      { $group: { _id: { year: "$year_added", month: "$month_added" }, count: { $sum: 1 } } },
    ]);
    const monthOrder = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December",
    ];
    return rows
      .map((r) => ({
        month: `${r._id.year}-${String(monthOrder.indexOf(r._id.month) + 1).padStart(2, "0")}`,
        count: r.count,
      }))
      .sort((a, b) => a.month.localeCompare(b.month));
  }

  async getContentAddedPerYear(filters, contentType) {
    const match = { ...buildMongoMatchStage(filters), type: contentType, year_added: { $ne: null } };
    return Title.aggregate([
      { $match: match },
      { $group: { _id: "$year_added", count: { $sum: 1 } } },
      { $sort: { _id: 1 } },
      { $project: { _id: 0, year: "$_id", count: 1 } },
    ]);
  }

  async getFilterOptions() {
    const [countries, genres, ratings, directors, years] = await Promise.all([
      Title.aggregate([
        { $unwind: "$countries" },
        { $match: { countries: { $ne: "Not Specified" } } },
        { $group: { _id: "$countries" } },
        { $sort: { _id: 1 } },
      ]),
      Title.aggregate([
        { $unwind: "$genres" },
        { $group: { _id: "$genres" } },
        { $sort: { _id: 1 } },
      ]),
      Title.distinct("rating"),
      Title.aggregate([
        { $unwind: "$directors_list" },
        { $match: { directors_list: { $ne: "Not Specified" } } },
        { $group: { _id: "$directors_list" } },
        { $sort: { _id: 1 } },
      ]),
      Title.distinct("release_year"),
    ]);

    return {
      countries: countries.map((c) => c._id),
      genres: genres.map((g) => g._id),
      ratings: ratings.filter(Boolean).sort(),
      directors: directors.map((d) => d._id),
      years: years.sort((a, b) => b - a),
    };
  }

  async getFilteredTitles(filters, { page = 1, limit = 20, sortBy = "title", sortOrder = "asc" } = {}) {
    const match = buildMongoMatchStage(filters);
    const sort = { [sortBy]: sortOrder === "asc" ? 1 : -1 };
    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      Title.find(match).sort(sort).skip(skip).limit(limit).lean(),
      Title.countDocuments(match),
    ]);

    return { data, pagination: { page, limit, total, totalPages: Math.ceil(total / limit) } };
  }
}

module.exports = MongoRepository;
