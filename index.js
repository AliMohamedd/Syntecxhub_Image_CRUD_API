require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const imageRoutes = require('./routes/image.route.js');

const app = express();

app.use(express.json());

app.use('/images', imageRoutes);

    
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log('Connected to MongoDB!');
    app.listen(3000, () => {
    console.log('Server is running on port 3000')
    });
})
.catch((err) => {
    console.log('Connection Failed!')
    console.error('FULL ERROR', err)
});