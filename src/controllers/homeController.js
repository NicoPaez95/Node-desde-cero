//src/controllers/homeController.js
const homeController = (req, res, next) => {

    try {

        const payload = {
            section: "home",
            message: "Bienvenido al mini portafolio",
        };

        return res.status(200).json(payload);
    } catch (err) {
        next(err);
    }
};
const boomController = (req, res, next) => {
    try {
        throw new Error("Falló algo dentro de /home/boom");
    } catch (err) {
        next(err);
    }
};
module.exports = { homeController, boomController }