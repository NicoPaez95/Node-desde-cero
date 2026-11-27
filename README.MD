# 🔍 Mini Portafolio Personal (Node.js & Express)

> 🌐 **Idioma:** Español

Una mini aplicación backend construida desde cero para entender la lógica real de Node.js y Express paso a paso, recibiendo peticiones HTTP y devolviendo respuestas JSON de forma clara y progresiva.

---

## 💡 ¿Qué hace esta aplicación?

- **Endpoints JSON:** Recibe peticiones (por ejemplo desde Postman o el navegador) y devuelve objetos JSON con la información solicitada del mini portafolio.
- **Aprendizaje progresivo:** Cada etapa suma un concepto concreto sin mezclar capas de golpe ni copiar y pegar a ciegas.

---

## 🛠️ Stack Tecnológico

- **Runtime:** Node.js
- **Framework web:** Express
- **Lenguaje:** JavaScript (ES6+ / CommonJS)

---

## 🎯 Objetivo del Proyecto

Comprender de fondo cómo funciona un servidor en Node.js y cómo Express abstrae tareas repetitivas, avanzando de a poco en cada commit con una funcionalidad simple y clara antes de llevar estos patrones al portafolio principal.

---

## 🧠 Conceptos a Trabajar

1. **Servidor nativo (`http`):** Entender cómo escucha un puerto, qué llega en `req` y cómo se responde en `res` sin frameworks.
2. **Express (`express()`, `app.use()`, `app.set()`, `Router`):** Ver cómo simplifica el manejo de rutas, middlewares y configuraciones.
3. **Middlewares:** Entender el flujo de `(req, res, next)`, el orden de ejecución y la diferencia frente a middlewares de manejo de errores (`(err, req, res, next)`).
4. **Caché:** Evitar repetir trabajo innecesario cuando los datos no cambiaron.
5. **Seguridad y control de tráfico:**
   - **Rate limit:** Limitar la cantidad de peticiones por ventana de tiempo para frenar abusos o ráfagas excesivas.
   - **Helmet:** Configurar cabeceras HTTP de seguridad básicas.

---

## 📁 Estructura Inicial del Proyecto

```text
mini-portfolio/
├── src/
│   ├── server.js       # Punto de entrada y levantamiento del servidor
│   ├── routes/         # Definición de rutas
│   └── controllers/    # Lógica de respuesta JSON
├── .env.example        # Ejemplo de variables de entorno
├── package.json
└── README.md

```

---

## ⚙️ Instalación y Ejecución Local

1. **Clonar el repositorio:**

```bash
git clone https://github.com/NicoPaez95/Node-desde-cero.git
cd Node-desde-cero

```

2. **Instalar dependencias:**

```bash
npm install

```

3. **Configurar variables de entorno (opcional):**

Crea un archivo `.env` a partir de `.env.example` si necesitás definir variables como el puerto:

```env
PORT=3000

```

4. **Iniciar el servidor:**

```bash
node src/server.js

```

---

## 📋 Roadmap de Aprendizaje

- [x] **Etapa 1 — Servidor nativo (`http`):** Levantar un servidor básico con un único endpoint que devuelva un objeto JSON (probado por ejemplo en Postman).
- [x] **Etapa 2 — Migración a Express:** Replicar el comportamiento usando `express()` y ver qué simplifica.
- [x] **Etapa 3 — Modularización y middlewares:** Separar rutas/controladores, usar `app.use()` y entender `next()` y middlewares de error.
- [ ] **Etapa 4 — Caché y seguridad:** Incorporar caché simple, `express-rate-limit` y `helmet`.

---

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.

```

```
