const mongoose = require("mongoose");
const fs = require("fs");
require("../../app_api/models/db"); // connects to MongoDB and registers Trip model

const Trip = mongoose.model("Trip");

const trips = JSON.parse(fs.readFileSync("trips.json", "utf8"));

async function seed() {
  try {
    await Trip.deleteMany({});
    await Trip.insertMany(trips);
    console.log("✅ Trips successfully loaded into MongoDB");
  } catch (err) {
    console.log("❌ Seed error:", err);
  } finally {
    mongoose.connection.close();
  }
}

seed();