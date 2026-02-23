const express = require('express');
const bodyParser = require('body-parser');

const hostRouter = express.Router();

hostRouter.get("/add-home", (req, res, next) => {

    res.sendFile(Path.join(__dirname, "views", "add-home.html"));
});

hostRouter.post("/add-home", (req, res, next) => {
  console.log(req.body);
  res.sendFile(Path.join(__dirname, "views", "home-added-.html"));
});

module.exports = hostRouter;
