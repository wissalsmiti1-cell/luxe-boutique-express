const express = require("express");
const app = express();

const timeMiddleware = require("./middleware/timeMiddleware");
const pagesRoutes = require("./routes/pages");

// template engine
app.set("view engine", "ejs");

// static files
app.use(express.static("public"));

// middleware
app.use(timeMiddleware);

// routes
app.use("/", pagesRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});