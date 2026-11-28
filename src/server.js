//src/server.js
const express = require("express");

const homeRouter = require("./routes/home.js");
const errorHandler = require("./middlewares/errorHandler.js")

const helmet = require("helmet");
const rateLimit = require("express-rate-limit")

const cacheMiddleware = require("./middlewares/cacheMiddleware.js")

const PORT = process.env.PORT || 3000;
const HOST = "127.0.0.1";
const server = express();

server.use(
    helmet(
        { contentSecurityPolicy: { directives: { "script-src": ["'self'"] } } }
    ))

server.use(rateLimit(
    {
        windowMs: 15 * 60 * 1000,
        limit: 100
    }

));

server.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`)
    next();
});

//midleware de cacheo
server.use(cacheMiddleware);
//rutas
server.use("/home", homeRouter);

server.use((req, res) => {
    res.status(404).json({
        ok: false,
        error: "Ruta no encontrada",
        method: req.method,
        url: req.url,
    });
});
//midleware de error 
server.use(errorHandler);

server.listen(PORT, HOST,
    () => { console.log(`Servidor corriendo en http://${HOST}:${PORT}`) }
);



