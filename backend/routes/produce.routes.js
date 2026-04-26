const express = require("express");
const router = express.Router();
const produceController = require("../controllers/produce.controller");

router.post("/register", produceController.registerProduce);
router.get("/:id", produceController.getProduce);

module.exports = router;
