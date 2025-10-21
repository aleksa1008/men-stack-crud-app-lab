const express = require("express");
const mongoose = require("mongoose");
const Beer = require("./models/beer.js");
const dotenv = require("dotenv");
const methodOverride = require("method-override");

dotenv.config();
const app = express();

app.use(express.urlencoded({ extended: false }));
app.use(methodOverride("_method"));
const path = require("path");
app.use(express.static(path.join(__dirname, "public")));
mongoose.connect(process.env.MONGODB_URI);

mongoose.connection.on("connected", () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}.`);
});

app.get("/", (req, res) => {
  res.render("index.ejs");
});

app.get("/beers", (req, res) => {
  res.render("beers/new.ejs");
});

app.post("/beers", async (req, res) => {
  const newBeer = new Beer({
    name: req.body.name,
    hasAlcohol: req.body.hasAlcohol === "on",
  });
  await newBeer.save();
  res.redirect("/beers/list");
});

app.get("/beers/list", async (req, res) => {
  const beers = await Beer.find({});
  res.render("beers/beer.ejs", { beers });
});

app.get("/beers/:id/edit", async (req, res) => {
  const beer = await Beer.findById(req.params.id);
  res.render("beers/edit.ejs", { beer });
});

app.put("/beers/:id", async (req, res) => {
  const { name, hasAlcohol } = req.body;
  await Beer.findByIdAndUpdate(req.params.id, {
    name,
    hasAlcohol: hasAlcohol === "on",
  });
  res.redirect("/beers/list");
});

app.delete("/beers/:id", async (req, res) => {
  await Beer.findByIdAndDelete(req.params.id);
  res.redirect("/beers/list");
});

app.listen(3000, () => {
  console.log("Listening on port 3000");
});
