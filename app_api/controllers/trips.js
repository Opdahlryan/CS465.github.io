const mongoose = require("mongoose");
const Trip = mongoose.model("Trip");

// GET /api/trips
const tripsList = async (req, res) => {
  try {
    const trips = await Trip.find({}).lean();
    res.status(200).json(trips);
  } catch (err) {
    res.status(500).json({ message: "Error retrieving trips", error: err });
  }
};

// GET /api/trips/:tripCode
const tripsReadOne = async (req, res) => {
  try {
    const trip = await Trip.findOne({ code: req.params.tripCode }).lean();
    if (!trip) {
      return res.status(404).json({ message: "Trip not found" });
    }
    res.status(200).json(trip);
  } catch (err) {
    res.status(500).json({ message: "Error retrieving trip", error: err });
  }
};

// POST /api/trips
const tripsAddTrip = async (req, res) => {
  try {
    const trip = await Trip.create(req.body);
    res.status(201).json(trip);
  } catch (err) {
    res.status(400).json({ message: "Error creating trip", error: err });
  }
};

// PUT /api/trips/:tripCode
const tripsUpdateTrip = async (req, res) => {
  try {
    const updated = await Trip.findOneAndUpdate(
      { code: req.params.tripCode },
      req.body,
      { new: true, runValidators: true }
    ).lean();

    if (!updated) {
      return res.status(404).json({ message: "Trip not found" });
    }

    res.status(200).json(updated);
  } catch (err) {
    res.status(400).json({ message: "Error updating trip", error: err });
  }
};

// DELETE /api/trips/:tripCode
const tripsDeleteTrip = async (req, res) => {
  try {
    const deleted = await Trip.findOneAndDelete({ code: req.params.tripCode }).lean();

    if (!deleted) {
      return res.status(404).json({ message: "Trip not found" });
    }

    res.status(204).send();
  } catch (err) {
    res.status(400).json({ message: "Error deleting trip", error: err });
  }
};

module.exports = {
  tripsList,
  tripsReadOne,
  tripsAddTrip,
  tripsUpdateTrip,
  tripsDeleteTrip
};