const mongoose = require("mongoose");

/**
 * Title Schema
 * -------------
 * Mirrors the output of data-processing/clean_netflix_data.py.
 * Arrays (genres, countries, directors_list, cast_list) are indexed
 * to keep $unwind-heavy aggregation pipelines (genre/country breakdowns,
 * heatmaps, top-director rankings) performant at scale.
 */
const titleSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    type: { type: String, enum: ["Movie", "TV Show"], required: true, index: true },
    title: { type: String, required: true, index: true },
    directors_list: { type: [String], default: [], index: true },
    cast_list: { type: [String], default: [] },
    countries: { type: [String], default: [], index: true },
    primary_country: { type: String, index: true },
    date_added_iso: { type: String, default: null },
    year_added: { type: Number, default: null, index: true },
    month_added: { type: String, default: null },
    release_year: { type: Number, required: true, index: true },
    decade: { type: Number, index: true },
    rating: { type: String, index: true },
    duration_minutes: { type: Number, default: null },
    duration_seasons: { type: Number, default: null },
    genres: { type: [String], default: [], index: true },
    description: { type: String },
  },
  { timestamps: true, collection: "titles" }
);

// Compound indexes for common filter combinations on the dashboard
titleSchema.index({ type: 1, release_year: 1 });
titleSchema.index({ primary_country: 1, type: 1 });

module.exports = mongoose.model("Title", titleSchema);
