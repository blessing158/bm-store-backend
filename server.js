
const express = require("express");
const helmet = require("helmet");

const app = express();

app.use(helmet());
app.use(express.json({ limit: "100kb" }));

const PORT = process.env.PORT || 10000;

const apps = [
  {
    id: "musiq",
    name: "MUSIQ",
    developer: "BM.DEVELOPERS",
    category: "Music & Audio",
    version: "1.0.0",
    description: "Your music. Your experience. All in one place.",
    iconUrl: null,
    screenshots: [],
    downloadUrl: null,
    featured: true
  }
];

app.get("/", (req, res) => {
  res.json({
    name: "BM Store API",
    status: "online",
    version: "1.0.0"
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    status: "online"
  });
});

app.get("/api/apps", (req, res) => {
  res.json({
    success: true,
    count: apps.length,
    apps: apps
  });
});

app.get("/api/apps/:id", (req, res) => {
  const found = apps.find(
    item => item.id === req.params.id
  );

  if (!found) {
    return res.status(404).json({
      success: false,
      message: "Application not found"
    });
  }

  res.json({
    success: true,
    app: found
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log("BM Store API running on port " + PORT);
});
  
