require("dotenv").config();
const mongoose = require("mongoose");
const { nanoid } = require("nanoid");

const urlSchema = new mongoose.Schema({
  link: {
    type: "String",
    required: true,
    unique: true,
  },
  shortCode: {
    type: String,
    required: true,
    unique: true,
    default: () => nanoid(8),
  },
  clicks: {
    type: Number,
    default: 0,
  },
});

const Url = mongoose.model("Url", urlSchema);

module.exports = Url;
