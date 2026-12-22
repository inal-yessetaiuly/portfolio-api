const express = require("express");
const profileRoutes = require("./routes/profileRoutes");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use("/api/profiles", profileRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Portfolio API is running"
  });
});

app.use((req, res, next) => {
  const error = new Error("Route not found");
  error.status = 404;
  next(error);
});

app.use((err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  const status = err.status || 500;

  res.status(status).json({
    error: status >= 500
      ? "Internal server error"
      : err.message
  });
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});