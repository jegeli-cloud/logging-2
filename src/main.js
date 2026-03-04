const express = require('express');
const logger = require('./logger');
const router = require('./routes');

//create the app
const app = express();
const PORT = 3000;

//start listening the defined routes
app.use(router);

const server = app.listen(PORT, () => {
  logger.info('[MAIN] Starting');
});

//on signal interruption, press ctrl+c
process.on('SIGINT', () => {
  logger.info('[MAIN] Stopping');
  server.close();
});