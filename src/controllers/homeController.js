//src/controllers/homeController.js
const cache = new Map();
const TTL_MS = 3 * 24 * 60 * 60 * 1000; // 3 días en milisegundos
const homeController = (req, res, next) => {

    try {

        const key = "home";
        const entry = cache.get(key);

        if (entry && Date.now() < entry.expiresAt) {
            return res.status(200).json(entry.data);
        }

        if (entry) {
            cache.delete(key);
        }

        const payload = {
            section: "home",
            message: "Bienvenido al mini portafolio",
        };
        cache.set(key, {
            data: payload,
            expiresAt: Date.now() + TTL_MS,

        })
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