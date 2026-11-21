const express = require("express");
const PORT = process.env.PORT || 3000;
const HOST = "127.0.0.1";

const server = express();
const homeRouter = express.Router();

server.use((req, res, next) => {
    next();
});

//estas son las rutas que crean la estructura de homeRouter que luego se implementaran  en el server 
homeRouter.get("/", (req, res) => {
    res.status(200).json({
        section: "home",
        message: "Bienvenido al mini portafolio",
    });
});
server.use("/home", homeRouter);
server.use((req, res) => {
    res.status(200).json({
        content: "ok",
        method: req.method,
        url: req.url,
    });
});
server.listen(PORT, HOST,
    () => { console.log(`Servidor corriendo en http://${HOST}:${PORT}`) }
)



