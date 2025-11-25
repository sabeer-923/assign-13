
const mongoose = require("mongoose");

// Connect to MongoDB using Mongoose
// This function is called once when the server starts
 const connectDb = async () => {
    try {
        // Attempt to establish a connection to the MongoDB Atlas cluster
        await mongoose.connect(
            "mongodb://localhost:27017"
        );

        console.log("DB connected successfully");

    } catch (error) {
        // If the connection fails, log the error for debugging
        console.log(error);
    }
};
module.exports = { connectDb };