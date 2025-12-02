const express = require("express")
const { SuccessResponse, ErrorResponse } = require("./src/utils");
const { StatusCodes } = require("http-status-codes");

const app = express();

app.get("/first", (req, res) => {
    try {
        return res.status(StatusCodes.OK).json(SuccessResponse)
    } catch (err) {
        return res.status(StatusCodes.INTERNAL_SERVER_ERROR).json(ErrorResponse)
    }
})

app.listen(3000, () => {
    console.log("server is working on", 3000)
})