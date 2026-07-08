/**
 * Centralized error handler — every asyncHandler-wrapped controller
 * funnels errors here instead of leaking stack traces to the client.
 */
function errorHandler(err, req, res, next) {
  console.error("❌", err.stack || err.message);
  const status = err.statusCode || 500;
  res.status(status).json({
    success: false,
    error: {
      message: err.message || "Internal server error",
      ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
    },
  });
}

function notFound(req, res) {
  res.status(404).json({ success: false, error: { message: `Route not found: ${req.originalUrl}` } });
}

module.exports = { errorHandler, notFound };
