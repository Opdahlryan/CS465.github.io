const mongoose = require("mongoose");
const Trip = mongoose.model("Trip");

// GET all trips
const tripsList = async (req, res) => {
  try {
    const trips = await Trip.find({}).lean();
    res.status(200).json(trips);
  } catch (err) {
    res.status(500).json(err);
  }
};

// GET single trip by code
const tripsReadOne = async (req, res) => {
  try {
    const trip = await Trip.findOne({ code: req.params.tripCode }).lean();
    if (!trip) {
      return res.status(404).json({ message: "Trip not found" });
    }
    res.status(200).json(trip);
  } catch (err) {
    res.status(500).json(err);
  }
};

module.exports = {
  tripsList,
  tripsReadOne
};