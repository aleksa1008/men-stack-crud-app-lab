const express = require("express");
const mongoose = require("mongoose");
const Beer = require("./models/beer.js");
const dotenv = require("dotenv");
dotenv.config();
const app = express();

app.use(express.urlencoded({ extended: true }));

mongoose.connect(process.env.MONGODB_URI);

mongoose.connection.on("connected", () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});

app.get("/", (req, res) => {
  res.render("index.ejs");
});

app.post("/beers", async (req, res) => {
  const newBeer = new Beer({
    name: req.body.name,
    hasAlcohol: req.body.hasAlcohol === "on",
  });
  await newBeer.save();
  res.redirect("/beers/list");
});

app.get("/beers", (req, res) => {
  res.render("beers/new.ejs");
});

app.get("/beers/list", async (req, res) => {
  const beers = await Beer.find({});
  res.render("beers/beer.ejs", { beers });
});

app.get("/beers/:id/edit", async (req, res) => {
  const beer = await Beer.findById(req.params.id);
  res.render("beers/edit.ejs", { beer });
});

app.post("/beers/:id/update", async (req, res) => {
  const { name, hasAlcohol } = req.body;
  await Beer.findByIdAndUpdate(req.params.id, {
    name,
    hasAlcohol: hasAlcohol === "on",
  });
  res.redirect("/beers/list");
});

app.post("/beers/:id/delete", async (req, res) => {
  await Beer.findByIdAndDelete(req.params.id);
  res.redirect("/beers/list");
});

app.listen(3000, () => {
  console.log("Listening on port 3000");
});
