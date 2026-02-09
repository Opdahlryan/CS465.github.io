const express = require("express");
const router = express.Router();

const ctrlTrips = require("../controllers/trips");

// GET /api/trips
router.get("/", ctrlTrips.tripsList);

// GET /api/trips/:tripCode
router.get("/:tripCode", ctrlTrips.tripsReadOne);

module.exports = router;