const { getRepository } = require("../repositories");
const asyncHandler = require("../utils/asyncHandler");
const extractFilters = require("../utils/extractFilters");

// GET /api/kpis
exports.getKPIs = asyncHandler(async (req, res) => {
  const kpis = await getRepository().getKPIs(extractFilters(req));
  res.json({ success: true, data: kpis });
});
