require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");

const { initRepository } = require("./src/repositories");
const { errorHandler, notFound } = require("./src/middleware/errorHandler");

const kpiRoutes = require("./src/routes/kpiRoutes");
const analyticsRoutes = require("./src/routes/analyticsRoutes");
const titlesRoutes = require("./src/routes/titlesRoutes");
const insightsRoutes = require("./src/routes/insightsRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

// --- Security & middleware ---
app.use(helmet());
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN?.split(",") || "*",
  })
);
app.use(express.json());
app.use(morgan(process.env.NODE_ENV === "development" ? "dev" : "combined"));

const apiLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 500 });
app.use("/api", apiLimiter);

// --- Health check ---
app.get("/health", (req, res) => res.json({ status: "ok", timestamp: new Date().toISOString() }));

// --- Routes ---
app.use("/api/kpis", kpiRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/titles", titlesRoutes);
app.use("/api/insights", insightsRoutes);

app.use(notFound);
app.use(errorHandler);

async function start() {
  await initRepository(); // connects to MongoDB, or falls back to in-memory store
  app.listen(PORT, () => {
    console.log(`🚀 Netflix Executive BI API running on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
