const mongoose = require('mongoose');


const connectDB = async () => {
    const con = await mongoose.connect(process.env.MONGO_URL);
    if (con) {
        console.log("Database Connected");
    } else {
        console.log("Database Connection Failed");
    }
};


module.exports = connectDB;