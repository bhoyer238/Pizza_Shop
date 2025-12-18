const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const MapSchema = new Schema({
  type: {
    type: String,
  },
  geometry: {
    type: {
      type: String,
    },
    coordinates: {
      type: [Number],
    },
  },
  properties: {
    name: {
      type: String,
    },
    address: {
      type: String,
    },
    phone: {
      type: String,
    },
  },
});

module.exports = mongoose.model("shopMap", MapSchema);
