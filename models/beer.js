const mongoose = require("mongoose")

const beerSchema = new mongoose.Schema({
  name: String,
  hasAlcohol: {
    type: Boolean,
    default: true,
  },
})

const Beer = mongoose.model("Beer", beerSchema)
module.exports = Beer
