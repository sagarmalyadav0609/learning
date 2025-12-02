const dotenv = require("dotenv").config();

module.exports = {
    PORT: process.env.PORT,
    BASE_URL : process.env.BASE_URL,
    DB_URL: process.env.DB_URL
}