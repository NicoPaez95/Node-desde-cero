// src/utils/nodeCacheAdapter.js
const NodeCache = require("node-cache");

// TTL por defecto en SEGUNDOS (ej: 3 días = 259200s) y chequeo cada 10 min
const cache = new NodeCache({
    stdTTL: 3 * 24 * 60 * 60,
    checkperiod: 600,
    useClones: true,
});

const getCache = (key) => {
    const value = cache.get(key);
    // node-cache devuelve undefined si no existe o expiró; normalizamos a null
    return value === undefined ? null : value;
};

const setCache = (key, data, ttlSeconds) => {
    if (typeof ttlSeconds === "number") {
        return cache.set(key, data, ttlSeconds);
    }
    return cache.set(key, data);
};

module.exports = { getCache, setCache };