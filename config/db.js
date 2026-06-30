const mongoose = require("mongoose");

async function connectDB() {
    try {
        const MONGODB_URI = "mongodb://127.0.0.1:27017/library-management";

        await mongoose.connect(MONGODB_URI);

        console.log("Database Connected");
    } catch (error) {
        console.log(error);
    }
}

module.exports = connectDB;