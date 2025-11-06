const mongoose = require('mongoose')

const URI = process.env.MONGO_URI || "mongodb://localhost:27017/mern"
mongoose.set('strictQuery', true);

const connecDB = async () => { 
    try {
        await mongoose.connect(URI);
        console.log("Connection Successful to DB!");
    } catch (error) {
        console.error("Database connection failed!", error && error.message ? error.message : error);
        process.exit(1);
    }
}

module.exports = connecDB;