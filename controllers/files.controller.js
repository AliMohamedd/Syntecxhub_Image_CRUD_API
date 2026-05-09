const Gallary = require("../models/gallery.model.js");

// Get all images
const getAllImages = async (req, res) => {
    try {
        const { page = 1, limit = 3 } = req.query;

        const skip = (page - 1) * limit;

        const gallary = await Gallary.find({}, "-_id image.url image.filename").skip(skip).limit(Number(limit));

        const total = await Gallary.countDocuments();

        res.status(200).json({
            total,
            page: Number(page),
            pages: Math.ceil(total / limit),
            gallary
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }             
};

// Get an image by ID
const getImageById = async (req, res) => {
    try {
        const gallary = await Gallary.findById(req.params.id, "-_id image.url image.filename");
        if (!gallary) {
            return res.status(404).json({
                success: false,
                error: "Image not found"
            });
        }
        res.status(200).json({
            success: true,
            gallary
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
};

// Upload an image      
const uploadImage = async (req, res) => {
        try {
            const gallary = await Gallary.create({
                image: {
                    url: req.file.path,
                    public_id: req.file.filename,
                    filename: req.file.originalname
                }
            });

            res.status(201).json({
                success: true,
                gallary
            });

        } catch (error) {

            res.status(500).json({
                success: false,
                error: error.message
            });
        }
};

module.exports = {
    getAllImages,
    getImageById,
    uploadImage
}