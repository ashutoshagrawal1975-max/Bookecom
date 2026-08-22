const mongoose = require("mongoose");
const dns = require("dns");

dns.setServers((process.env.MONGO_DNS_SERVERS || "1.1.1.1,8.8.8.8")
    .split(",")
    .map(server => server.trim())
    .filter(Boolean));

const connectDB = async () => {
    try {
    
        const connection = await mongoose.connect(process.env.MONGO_URI);

        console.log(`MongoDB Connected : ${connection.connection.host}`);
    } catch (error) {
        console.log(" MongoDB Connection Failed");
        console.log(error.message);
        throw error;
    }
};

module.exports = connectDB;