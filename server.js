const express = require("express");
const path = require("path");
const cors = require("cors");

// Database connection + models live under app_api (Separation of Concerns)
require("./app_api/models/db");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors());

// 1) Static files (CSS/images/JS) still come from /public
app.use(express.static(path.join(__dirname, "public")));

// 2) View engine setup (HBS)
app.set("views", path.join(__dirname, "app_server", "views"));
app.set("view engine", "hbs");

// 3) Register partials folder (optional but recommended)
const hbs = require("hbs");
hbs.registerPartials(path.join(__dirname, "app_server", "views", "partials"));

// 4) Routes
// MVC routes (site pages)
const routes = require("./app_server/routes/index");

// API routes (top-level API app)
const apiRoutes = require("./app_api/routes");

app.use("/", routes);
app.use("/api", apiRoutes);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});