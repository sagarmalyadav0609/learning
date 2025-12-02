const express = require("express")
const { SuccessResponse, ErrorResponse } = require("./src/utils");
const { StatusCodes } = require("http-status-codes");
const { ServerConfig } = require("./src/config");
const dotenv = require("dotenv").config();

const app = express();

app.get("/first", (req, res) => {
    try {
        return res.status(StatusCodes.OK).json(SuccessResponse)
    } catch (err) {
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(ErrorResponse)
    }
})

app.listen(ServerConfig.PORT, () => {
    console.log("server is working on", ServerConfig.PORT)
})