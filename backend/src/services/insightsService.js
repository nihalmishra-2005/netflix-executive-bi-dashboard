/**
 * insightsService
 * -----------------
 * Turns raw aggregated numbers into plain-English executive insights.
 * This is deliberately rule-based (deterministic, explainable, no API
 * cost) — the AI-powered layer in aiInsightsService.js builds on top
 * of these same numbers for narrative/strategic framing.
 */

function generateInsights(repo) {
  return async function (filters) {
    const [
      kpis,
      typeDistribution,
      topCountries,
      topGenres,
      yearlyGrowth,
      ratingsDistribution,
      topDirectors,
      releaseTrend,
    ] = await Promise.all([
      repo.getKPIs(filters),
      repo.getTypeDistribution(filters),
      repo.getTopProducingCountries(filters, 5),
      repo.getTopGenres(filters, 5),
      repo.getYearlyGrowth(filters),
      repo.getRatingsDistribution(filters),
      repo.getTopDirectors(filters, 5),
      repo.getReleaseTrend(filters),
    ]);

    const insights = [];

    // 1. Top producing country
    if (topCountries.length) {
      const top = topCountries[0];
      const pct = ((top.count / kpis.totalTitles) * 100).toFixed(1);
      insights.push({
        category: "Content Origin",
        question: "Which countries produce the highest content?",
        insight: `${top.country} leads content production with ${top.count} titles (${pct}% of the catalog), followed by ${topCountries[1]?.country || "N/A"} and ${topCountries[2]?.country || "N/A"}.`,
      });
    }

    // 2. Top genre
    if (topGenres.length) {
      const top = topGenres[0];
      insights.push({
        category: "Genre Strategy",
        question: "Which genre has the highest production?",
        insight: `${top.genre} is the most produced genre with ${top.count} titles, signaling strong catalog investment and likely viewer demand in this category.`,
      });
    }

    // 3. Movies vs TV Shows shift
    const movieCount = typeDistribution.find((t) => t.name === "Movies")?.value || 0;
    const showCount = typeDistribution.find((t) => t.name === "TV Shows")?.value || 0;
    const recentYears = releaseTrend.filter((r) => r.year >= new Date().getFullYear() - 5);
    const recentMovieAvg = recentYears.reduce((s, r) => s + r.Movie, 0) / (recentYears.length || 1);
    const recentShowAvg = recentYears.reduce((s, r) => s + r["TV Show"], 0) / (recentYears.length || 1);
    const shiftDirection = recentShowAvg > recentMovieAvg ? "TV Shows" : "Movies";
    insights.push({
      category: "Content Mix",
      question: "Is Netflix shifting towards TV Shows?",
      insight: `The catalog holds ${movieCount} movies vs ${showCount} TV shows overall. In the most recent 5 release years, average annual output favors ${shiftDirection} (${shiftDirection === "TV Shows" ? recentShowAvg.toFixed(0) : recentMovieAvg.toFixed(0)} titles/year), suggesting a ${shiftDirection === "TV Shows" ? "strategic pivot toward serialized content to drive retention" : "continued reliance on movies for catalog breadth"}.`,
    });

    // 4. Dominant rating
    if (ratingsDistribution.length) {
      const top = ratingsDistribution[0];
      const pct = ((top.count / kpis.totalTitles) * 100).toFixed(1);
      insights.push({
        category: "Audience & Compliance",
        question: "Which ratings dominate the platform?",
        insight: `${top.rating} is the most common rating (${pct}% of titles), indicating the catalog skews toward ${["TV-MA", "R", "NC-17"].includes(top.rating) ? "mature audiences" : "general/family audiences"}.`,
      });
    }

    // 5. Peak growth year
    if (yearlyGrowth.length > 1) {
      let maxGrowth = { year: null, delta: -Infinity };
      for (let i = 1; i < yearlyGrowth.length; i++) {
        const delta = yearlyGrowth[i].count - yearlyGrowth[i - 1].count;
        if (delta > maxGrowth.delta) maxGrowth = { year: yearlyGrowth[i].year, delta };
      }
      insights.push({
        category: "Growth Trend",
        question: "Which years experienced maximum growth?",
        insight: `${maxGrowth.year} saw the sharpest year-over-year increase in content releases (+${maxGrowth.delta} titles vs the prior year), likely reflecting a period of aggressive content acquisition or original production scale-up.`,
      });
    }

    // 6. Top director contribution
    if (topDirectors.length) {
      const top = topDirectors[0];
      insights.push({
        category: "Talent & Production",
        question: "Which directors contribute most?",
        insight: `${top.director} has the most credited titles (${top.count}) in the catalog, indicating a high-value recurring production relationship.`,
      });
    }

    // 7. Strategic recommendation (synthesized)
    insights.push({
      category: "Strategic Recommendation",
      question: "What content strategy should Netflix adopt?",
      insight: `Given ${topCountries[0]?.country || "the top market"}'s dominance in output and the concentration in ${topGenres[0]?.genre || "the leading genre"}, Netflix should balance continued investment there with expansion into underrepresented high-growth markets, while ${shiftDirection === "TV Shows" ? "doubling down on serialized formats to improve engagement metrics" : "diversifying into more episodic content to reduce churn"}.`,
    });

    return insights;
  };
}

module.exports = { generateInsights };
