const express = require("express");
const router = express.Router();

const ctrlMain = require("../controllers/main");

// Home page
router.get("/", ctrlMain.home);

// Other pages (optional but makes Module Two look complete)
router.get("/travel", ctrlMain.travel);
router.get("/rooms", ctrlMain.rooms);
router.get("/meals", ctrlMain.meals);
router.get("/news", ctrlMain.news);
router.get("/about", ctrlMain.about);
router.get("/contact", ctrlMain.contact);

module.exports = router;