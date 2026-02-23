const express = require("express");
const router = express.Router();

const ctrlTrips = require("../controllers/trips");

// /api/trips
router.get("/", ctrlTrips.tripsList);
router.post("/", ctrlTrips.tripsAddTrip);

// /api/trips/:tripCode
router.get("/:tripCode", ctrlTrips.tripsReadOne);
router.put("/:tripCode", ctrlTrips.tripsUpdateTrip);
router.delete("/:tripCode", ctrlTrips.tripsDeleteTrip);

module.exports = router;