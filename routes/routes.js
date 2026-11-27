const express = require("express");
const router = express.Router();
const path = require("path");

router.get("/", (req, res) => {
  res.render("home", { title: "nutrition" });
});

router.get("/recipe", (req, res) => {
  res.render("recipe", { title: "recipe" });
});

router.get("/login", (req, res) => {
  res.render("login");
});

router.get("/signup", (req, res) => {
  res.render("signup", { title: "sign up" });
});

module.exports = router;
