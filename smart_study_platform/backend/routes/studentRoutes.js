const express = require("express");
const { getMaterials } = require("../controllers/studentController");

const router = express.Router();

router.post("/get-materials", getMaterials);

module.exports = router;
