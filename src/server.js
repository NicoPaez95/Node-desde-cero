const express = require("express");
const PORT = process.env.PORT || 3000;
const HOST = "127.0.0.1";

const server = express();
const homeRouter = express.Router();

server.use((req, res, next) => {
    console.log(`${req.method}${req.url}`)
    next();
});

//estas son las rutas que crean la estructura de homeRouter que luego se implementaran  en el server 
homeRouter.get("/", (req, res, next) => {
    try {
        res.status(200).json({
            section: "home",
            message: "Bienvenido al mini portafolio",
        });
    } catch (err) {
        next(err);
    }
});
// Ruta de prueba para forzar un error y ver cómo llega al middleware final
homeRouter.get("/boom", (req, res, next) => {
    try {
        throw new Error("Falló algo dentro de /home/boom");
    } catch (err) {
        next(err);
    }
});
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
server.use((err, req, res, next) => {
    console.log("Error capturado", err.message);
    res.status(500).json({
        ok: false,
        error: err.message || "Error interno del servidor",
    });
})


server.listen(PORT, HOST,
    () => { console.log(`Servidor corriendo en http://${HOST}:${PORT}`) }
);



