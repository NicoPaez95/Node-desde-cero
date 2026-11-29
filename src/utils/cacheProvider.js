// src/utils/cacheProvider.js
const nativeCache = require("./cache.js");
const nodeCacheAdapter = require("./nodeCacheAdapter.js");

const driver = (process.env.CACHE_DRIVER || "memory").toLowerCase();

const providers = {
    memory: nativeCache,
    "node-cache": nodeCacheAdapter,
};

if (!providers[driver]) {
    throw new Error(
        `CACHE_DRIVER inválido: "${driver}". Usá "memory" o "node-cache".`
    );
}

const activeCache = providers[driver];

module.exports = {
    getCache: activeCache.getCache,
    setCache: activeCache.setCache,
    driver,
};