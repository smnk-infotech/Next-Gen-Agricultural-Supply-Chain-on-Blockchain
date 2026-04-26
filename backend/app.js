const express = require("express");
const cors = require("cors");
const produceRoutes = require("./routes/produce.routes");
const ipfsRoutes = require("./routes/ipfs.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("AgriTrade API is running");
});

// Routes
app.use("/api/produce", produceRoutes);
app.use("/api/ipfs", ipfsRoutes);

module.exports = app;
