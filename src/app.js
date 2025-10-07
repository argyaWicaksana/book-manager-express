const express = require('express');
const path = require('path');
const fs = require('fs');
const { errorHandler } = require('./middlewares/errorHandler');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const routesDir = path.join(__dirname, './routes');
fs.readdirSync(routesDir).forEach(file => {
  const routePath = path.join(routesDir, file);
  const routePathWithoutExt = path.parse(routePath).name;

  const dashedRoutePath = routePathWithoutExt.replace(/([a-zA-Z])(?=[A-Z])/g, '$1-').toLowerCase();

  app.use(`/api/${dashedRoutePath}`, require(routePath));
});

app.use(errorHandler)

module.exports = app;
