const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const offerSchema = new Schema({
  name: {
    type: String,
    required: true,
    index: { unique: true },
  },
  image: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  discountedValue: {
    type: Number,
    required: true,
  },
  size: {
    type: String,
    required: true,
    enum: ["small", "medium", "large"],
  },
  vegNonveg: {
    type: String,
    required: true,
    enum: ["Pure-Veg", "Non-Veg"],
  },
});

module.exports = mongoose.model("offer", offerSchema);
