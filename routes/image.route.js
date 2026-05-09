const express = require('express');
const router = express.Router();
const upload = require("../middleware/upload.middleware.js");
const { getAllImages, getImageById, uploadImage } = require('../controllers/files.controller.js');

// Get all images
router.get('/', getAllImages);

// Get an image by ID
router.get('/:id', getImageById );

// Upload an image
router.post('/', upload.single("image"), uploadImage);

module.exports = router