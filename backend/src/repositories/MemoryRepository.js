const fs = require("fs");
const path = require("path");
const { buildFilterPredicate } = require("./filterUtils");

/**
 * MemoryRepository
 * -----------------
 * Fallback data layer used when no MongoDB connection is configured
 * (DATA_SOURCE=memory, or DATA_SOURCE=auto with no valid MONGODB_URI).
 * Loads the pre-cleaned dataset once at startup and answers every
 * query the dashboard needs via plain JS array operations.
 *
 * This exists so the project can be cloned and run instantly for a demo
 * or interview without provisioning a database — MongoRepository below
 * is the production implementation used with a real Atlas cluster.
 */
class MemoryRepository {
  constructor() {
    const dataPath = path.join(__dirname, "..", "..", "data", "netflix_processed.json");
    this.data = JSON.parse(fs.readFileSync(dataPath, "utf-8"));
    console.log(`📦 MemoryRepository loaded ${this.data.length} titles (demo mode, no MongoDB)`);
  }

  _filtered(filters) {
    return this.data.filter(buildFilterPredicate(filters));
  }

  async getKPIs(filters) {
    const rows = this._filtered(filters);
    const movies = rows.filter((r) => r.type === "Movie");
    const shows = rows.filter((r) => r.type === "TV Show");

    const directors = new Set();
    const countries = new Set();
    rows.forEach((r) => {
      r.directors_list.forEach((d) => d !== "Not Specified" && directors.add(d));
      r.countries.forEach((c) => c !== "Not Specified" && countries.add(c));
    });

    const durations = movies.map((m) => m.duration_minutes).filter(Boolean);
    const avgDuration = durations.length
      ? Math.round(durations.reduce((a, b) => a + b, 0) / durations.length)
      : 0;

    const ratingCounts = {};
    rows.forEach((r) => {
      if (r.rating) ratingCounts[r.rating] = (ratingCounts[r.rating] || 0) + 1;
    });
    const mostPopularRating = Object.entries(ratingCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || "N/A";

    const latestYear = rows.length ? Math.max(...rows.map((r) => r.release_year)) : null;

    return {
      totalTitles: rows.length,
      totalMovies: movies.length,
      totalTVShows: shows.length,
      totalDirectors: directors.size,
      totalCountries: countries.size,
      avgMovieDuration: avgDuration,
      latestReleaseYear: latestYear,
      mostPopularRating,
    };
  }

  async getTypeDistribution(filters) {
    const rows = this._filtered(filters);
    const movies = rows.filter((r) => r.type === "Movie").length;
    const shows = rows.filter((r) => r.type === "TV Show").length;
    return [
      { name: "Movies", value: movies },
      { name: "TV Shows", value: shows },
    ];
  }

  async getTopGenres(filters, limit = 10) {
    const rows = this._filtered(filters);
    const counts = {};
    rows.forEach((r) => r.genres.forEach((g) => (counts[g] = (counts[g] || 0) + 1)));
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, limit)
      .map(([genre, count]) => ({ genre, count }));
  }

  async getCountryDistribution(filters) {
    const rows = this._filtered(filters);
    const counts = {};
    rows.forEach((r) =>
      r.countries.forEach((c) => {
        if (c !== "Not Specified") counts[c] = (counts[c] || 0) + 1;
      })
    );
    return Object.entries(counts).map(([country, count]) => ({ country, count }));
  }

  async getYearlyGrowth(filters) {
    const rows = this._filtered(filters);
    const counts = {};
    rows.forEach((r) => {
      counts[r.release_year] = (counts[r.release_year] || 0) + 1;
    });
    return Object.entries(counts)
      .map(([year, count]) => ({ year: Number(year), count }))
      .sort((a, b) => a.year - b.year);
  }

  async getRatingsDistribution(filters) {
    const rows = this._filtered(filters);
    const counts = {};
    rows.forEach((r) => {
      const key = r.rating || "Not Rated";
      counts[key] = (counts[key] || 0) + 1;
    });
    return Object.entries(counts)
      .map(([rating, count]) => ({ rating, count }))
      .sort((a, b) => b.count - a.count);
  }

  async getDurationHistogram(filters) {
    const rows = this._filtered({ ...filters, contentType: "Movie" });
    const buckets = [
      { label: "0-60", min: 0, max: 60 },
      { label: "61-90", min: 61, max: 90 },
      { label: "91-120", min: 91, max: 120 },
      { label: "121-150", min: 121, max: 150 },
      { label: "151-180", min: 151, max: 180 },
      { label: "180+", min: 181, max: Infinity },
    ];
    return buckets.map((b) => ({
      label: b.label,
      count: rows.filter(
        (r) => r.duration_minutes != null && r.duration_minutes >= b.min && r.duration_minutes <= b.max
      ).length,
    }));
  }

  async getTopDirectors(filters, limit = 10) {
    const rows = this._filtered(filters);
    const counts = {};
    rows.forEach((r) =>
      r.directors_list.forEach((d) => {
        if (d !== "Not Specified") counts[d] = (counts[d] || 0) + 1;
      })
    );
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, limit)
      .map(([director, count]) => ({ director, count }));
  }

  async getReleaseTrend(filters) {
    const rows = this._filtered(filters);
    const byYear = {};
    rows.forEach((r) => {
      if (!byYear[r.release_year]) byYear[r.release_year] = { year: r.release_year, Movie: 0, "TV Show": 0 };
      byYear[r.release_year][r.type]++;
    });
    return Object.values(byYear).sort((a, b) => a.year - b.year);
  }

  async getCountryGenreHeatmap(filters, topN = 8) {
    const rows = this._filtered(filters);

    const countryCounts = {};
    rows.forEach((r) => {
      const c = r.primary_country;
      if (c !== "Not Specified") countryCounts[c] = (countryCounts[c] || 0) + 1;
    });
    const topCountries = Object.entries(countryCounts).sort((a, b) => b[1] - a[1]).slice(0, topN).map(([c]) => c);

    const genreCounts = {};
    rows.forEach((r) => r.genres.forEach((g) => (genreCounts[g] = (genreCounts[g] || 0) + 1)));
    const topGenres = Object.entries(genreCounts).sort((a, b) => b[1] - a[1]).slice(0, topN).map(([g]) => g);

    const matrix = [];
    topCountries.forEach((country) => {
      topGenres.forEach((genre) => {
        const count = rows.filter((r) => r.primary_country === country && r.genres.includes(genre)).length;
        matrix.push({ country, genre, count });
      });
    });

    return { countries: topCountries, genres: topGenres, matrix };
  }

  async getTopProducingCountries(filters, limit = 10) {
    return (await this.getCountryDistribution(filters)).sort((a, b) => b.count - a.count).slice(0, limit);
  }

  async getAvgDurationByGenre(filters) {
    const rows = this._filtered({ ...filters, contentType: "Movie" });
    const sums = {};
    rows.forEach((r) => {
      if (r.duration_minutes == null) return;
      r.genres.forEach((g) => {
        if (!sums[g]) sums[g] = { total: 0, count: 0 };
        sums[g].total += r.duration_minutes;
        sums[g].count += 1;
      });
    });
    return Object.entries(sums)
      .map(([genre, { total, count }]) => ({ genre, avgDuration: Math.round(total / count) }))
      .sort((a, b) => b.avgDuration - a.avgDuration)
      .slice(0, 12);
  }

  async getRatingVsType(filters) {
    const rows = this._filtered(filters);
    const matrix = {};
    rows.forEach((r) => {
      const key = r.rating || "Not Rated";
      if (!matrix[key]) matrix[key] = { rating: key, Movie: 0, "TV Show": 0 };
      matrix[key][r.type]++;
    });
    return Object.values(matrix).sort((a, b) => (b.Movie + b["TV Show"]) - (a.Movie + a["TV Show"]));
  }

  async getMonthlyAdditionTrend(filters) {
    const rows = this._filtered(filters).filter((r) => r.year_added && r.month_added);
    const monthOrder = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December",
    ];
    const counts = {};
    rows.forEach((r) => {
      const key = `${r.year_added}-${String(monthOrder.indexOf(r.month_added) + 1).padStart(2, "0")}`;
      counts[key] = (counts[key] || 0) + 1;
    });
    return Object.entries(counts)
      .map(([month, count]) => ({ month, count }))
      .sort((a, b) => a.month.localeCompare(b.month));
  }

  async getContentAddedPerYear(filters, contentType) {
    const rows = this._filtered({ ...filters, contentType }).filter((r) => r.year_added);
    const counts = {};
    rows.forEach((r) => (counts[r.year_added] = (counts[r.year_added] || 0) + 1));
    return Object.entries(counts)
      .map(([year, count]) => ({ year: Number(year), count }))
      .sort((a, b) => a.year - b.year);
  }

  async getFilterOptions() {
    const countries = new Set();
    const genres = new Set();
    const ratings = new Set();
    const directors = new Set();
    const years = new Set();

    this.data.forEach((r) => {
      r.countries.forEach((c) => c !== "Not Specified" && countries.add(c));
      r.genres.forEach((g) => genres.add(g));
      if (r.rating) ratings.add(r.rating);
      r.directors_list.forEach((d) => d !== "Not Specified" && directors.add(d));
      years.add(r.release_year);
    });

    return {
      countries: [...countries].sort(),
      genres: [...genres].sort(),
      ratings: [...ratings].sort(),
      directors: [...directors].sort(),
      years: [...years].sort((a, b) => b - a),
    };
  }

  async getFilteredTitles(filters, { page = 1, limit = 20, sortBy = "title", sortOrder = "asc" } = {}) {
    let rows = this._filtered(filters);
    const total = rows.length;

    rows = [...rows].sort((a, b) => {
      const av = a[sortBy], bv = b[sortBy];
      if (av == null) return 1;
      if (bv == null) return -1;
      if (typeof av === "string") return sortOrder === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
      return sortOrder === "asc" ? av - bv : bv - av;
    });

    const start = (page - 1) * limit;
    const paged = rows.slice(start, start + limit);

    return {
      data: paged,
      pagination: { page, limit, total, totalPages: Math.ceil(total / limit) },
    };
  }
}

module.exports = MemoryRepository;
