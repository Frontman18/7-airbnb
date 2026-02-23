//Core Module
const path = require('path');

const express = require('express');

const rootDir = require('../util/path-util');

const storeRouter = express.Router();


storeRouter.get("/", (req, res, next) => {
  res.send(path.join__rootDir, "views", "index.html");
});

module.exports = storeRouter;
