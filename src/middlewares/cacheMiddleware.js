// src/middlewares/cacheMiddleware.js
const { getCache, setCache } = require("../utils/cacheProvider.js");

const cacheMiddleware = (req, res, next) => {
    //cheque el metodo no sea por  un post ,put,patch 
    if (req.method !== "GET") {
        return next();
    }
    //chequea si en cache existe
    const key = req.originalUrl;
    const cachedData = getCache(key);

    if (cachedData !== null) {
        return res.status(200).json(cachedData);
    }
    const originalJson = res.json.bind(res);
    res.json = (body) => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
            setCache(key, body);
        }
        return originalJson(body);
    }
    //sino pasa con next
    next();
}

module.exports = cacheMiddleware;