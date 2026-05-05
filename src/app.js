const express = require("express");
const routes = require("./routes/cartRoutes");

const app = express();

app.use(express.json());
app.use("/api", routes);

module.exports = app;