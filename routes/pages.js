const express = require("express");
const router = express.Router();

// MAIN PAGES

router.get("/", (req, res) => {
  res.render("home");
});

router.get("/services", (req, res) => {
  res.render("services");
});

router.get("/contact", (req, res) => {
  res.render("contact");
});

// SERVICE PAGES

router.get("/interior", (req, res) => {
  res.render("interior");
});

router.get("/furniture", (req, res) => {
  res.render("furniture");
});

router.get("/lighting", (req, res) => {
  res.render("lighting");
});

module.exports = router;