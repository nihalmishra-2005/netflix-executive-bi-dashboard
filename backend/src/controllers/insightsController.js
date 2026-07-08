const { getRepository } = require("../repositories");
const { generateInsights } = require("../services/insightsService");
const asyncHandler = require("../utils/asyncHandler");
const extractFilters = require("../utils/extractFilters");

// GET /api/insights — rule-based business insights (see AI variant in aiController)
exports.getInsights = asyncHandler(async (req, res) => {
  const repo = getRepository();
  const insights = await generateInsights(repo)(extractFilters(req));
  res.json({ success: true, data: insights });
});
