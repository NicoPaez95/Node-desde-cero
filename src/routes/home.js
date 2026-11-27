//src/routes/home.js

const express = require("express");
const router = express.Router();
const { homeController, boomController } = require("../controllers/homeController.js");

router.get("/", homeController);

router.get("/boom", boomController);

module.exports = router;




