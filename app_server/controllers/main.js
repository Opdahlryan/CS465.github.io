const trips = require("../data/trips.json");
const home = (req, res) => {
  // updated version above
};

const travel = (req, res) => {
  res.render("travel", {
    title: "Travel Packages",
    page: "travel",
    trips: trips
  });
};

const rooms = (req, res) => {
  res.render("rooms", { title: "Rooms", page: "rooms" });
};

const meals = (req, res) => {
  res.render("meals", { title: "Meals", page: "meals" });
};

const news = (req, res) => {
  res.render("news", { title: "News", page: "news" });
};

const about = (req, res) => {
  res.render("about", { title: "About", page: "about" });
};

const contact = (req, res) => {
  res.render("contact", { title: "Contact", page: "contact" });
};

module.exports = {
  home,
  travel,
  rooms,
  meals,
  news,
  about,
  contact
};