//src/routes/home.js

const express = require("express");
const router = express.Router();

router.get("/", (req, res, next) => {

    try {
        res.status(200).json({
            section: "home",
            message: "Bienvenido al mini portafolio",


        });
    } catch (err) {
        next(err);
    }
});

router.get("/boom", (req, res, next) => {
    try {
        throw new Error("Falló algo dentro de /home/boom");
    } catch (err) {
        next(err);
    }
});


module.exports = router;




