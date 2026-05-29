const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect("mongodb://likhithdaz16_db_user:3WWzPtmyJephMCKg@ac-gcfdgpi-shard-00-00.wgj7pxx.mongodb.net:27017,ac-gcfdgpi-shard-00-01.wgj7pxx.mongodb.net:27017,ac-gcfdgpi-shard-00-02.wgj7pxx.mongodb.net:27017/?ssl=true&replicaSet=atlas-btbby7-shard-0&authSource=admin&appName=Cluster0");

        console.log("MongoDB Connected");
    } catch (error) {
        console.log(error.message);
        process.exit(1);
    }
};

module.exports = connectDB;

// mongodb+srv://likhithdaz16_db_user:3WWzPtmyJephMCKg@cluster0.wgj7pxx.mongodb.net/");