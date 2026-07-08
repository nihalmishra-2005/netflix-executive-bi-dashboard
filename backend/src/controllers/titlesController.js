const { getRepository } = require("../repositories");
const asyncHandler = require("../utils/asyncHandler");
const extractFilters = require("../utils/extractFilters");

// GET /api/titles — filtered, paginated, sortable, searchable title list
exports.getTitles = asyncHandler(async (req, res) => {
  const filters = extractFilters(req);
  const { page = 1, limit = 20, sortBy = "title", sortOrder = "asc" } = req.query;

  const result = await getRepository().getFilteredTitles(filters, {
    page: Number(page),
    limit: Number(limit),
    sortBy,
    sortOrder,
  });

  res.json({ success: true, ...result });
});
