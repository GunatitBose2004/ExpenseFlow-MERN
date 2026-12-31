const mongoose = require("mongoose");

const errorHandler = (err, req, res, next) => {

    console.error(err.message);

    // Handle malformed JSON request bodies
if (err.type === "entity.parse.failed") {
    return res.status(400).json({
        message: "Malformed JSON"
    });
}

    // Mongoose validation error
    if (err.name === "ValidationError") {
        return res.status(400).json({
            message: err.message
        });
    }

    // Invalid MongoDB ID
    if (err instanceof mongoose.Error.CastError) {
        return res.status(400).json({
            message: "Invalid expense ID"
        });
    }

    // Unexpected server error
    res.status(500).json({
        message: "Internal Server Error"
    });
};

module.exports = errorHandler;