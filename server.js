const express = require("express");
const path = require("path");

require("./app_server/models/db");

const app = express();
const PORT = process.env.PORT || 3000;

// 1) Static files (CSS/images/JS) still come from /public
app.use(express.static(path.join(__dirname, "public")));

// 2) View engine setup (HBS)
app.set("views", path.join(__dirname, "app_server", "views"));
app.set("view engine", "hbs");

// 3) Register partials folder (optional but recommended)
const hbs = require("hbs");
hbs.registerPartials(path.join(__dirname, "app_server", "views", "partials"));

// 4) Routes
const routes = require("./app_server/routes/index");
const tripsRouter = require("./app_server/routes/trips");

app.use("/", routes);
app.use("/api", tripsRouter);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});