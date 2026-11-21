//const http = require("http");
const express = require("express");
const PORT = process.env.PORT || 3000;
const HOST = "127.0.0.1";

const server = express();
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

// Función callback que se ejecutará cada vez que llegue una petición HTTP
/*const manejoPeticion = (req, res) => {
    //el header de respuesta
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify({
        content: "ok",
        method: req.method,
        url: req.url,

    })


    )

};*/

/*
Crea la instancia del servidor y le pasa el callback por referencia
seria como la maqueta que tiene toda la funcion manejoPeticion guardada para
 que se ejecute cuando llegue una peticion
 */
//const server = http.createServer(manejoPeticion);

/*
// Pone el servidor a escuchar en el host y puerto indicados
server.listen(PORT, "127.0.0.1", () => {
    console.log(`Servidor corriendo en http://127.0.0.1:${PORT}`);

}

);
*/



