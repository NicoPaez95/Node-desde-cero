// src/middlewares/errorHandler.js
const errorHandler = (err, req, res, next) => {
    console.error("Error capturado:", err.message);

    const statusCode = err.statusCode || 500;
    const message =
        statusCode === 500
            ? err.message || "Error interno del servidor"
            : err.message;

    res.status(statusCode).json({
        ok: false,
        error: message,
    });
};

module.exports = errorHandler;