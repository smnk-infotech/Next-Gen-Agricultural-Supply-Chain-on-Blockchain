const express = require("express");
const router = express.Router();
const ipfsService = require("../services/ipfs.service");

router.post("/pin-json", async (req, res) => {
    try {
        const cid = await ipfsService.pinMetadata(req.body);
        res.json({ cid });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
