const app = require("../app");
const connectDB = require("../config/db");

let connection;

module.exports = async (req, res) => {
    connection ||= connectDB();
    await connection;
    return app(req, res);
};