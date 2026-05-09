const mongoose = require("mongoose");

const gallerySchema = new mongoose.Schema({
    image: {

        url: String,

        public_id: String,

        filename: String
    }

}, { timestamps: true });

module.exports = mongoose.model("Gallery", gallerySchema);