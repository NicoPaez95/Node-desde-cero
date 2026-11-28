// src/utils/cache.js
const cache = new Map();
const DEFAULT_TTL_MS = 3 * 24 * 60 * 60 * 1000; // 3 días en milisegundos

const getCache = (key) => {
    const entry = cache.get(key);

    if (!entry) {
        return null;
    }

    if (Date.now() >= entry.expiresAt) {
        cache.delete(key);
        return null;
    }

    return entry.data;
};

const setCache = (key, data, ttlMs = DEFAULT_TTL_MS) => {
    cache.set(key, {
        data,
        expiresAt: Date.now() + ttlMs,
    });
};

module.exports = {
    getCache,
    setCache,
};