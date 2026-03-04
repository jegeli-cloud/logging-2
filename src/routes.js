const { Router } = require('express');
const logger = require('./logger');
const counter = require('./counter');

const router = Router();

//route tally reading
router.get('/counter-read', (req, res) => {
  logger.info("[ENDPOINT] GET '/counter-read'");
  const value = counter.read();
  logger.info(`[COUNTER] read ${value}`);
  res.json({ count: value });
});

//route tally increasing
router.get('/counter-increase', (req, res) => {
  logger.info("[ENDPOINT] GET '/counter-increase'");
  const value = counter.increase();
  logger.info(`[COUNTER] increase ${value}`);
  res.json({ count: value });
});

//route tally zeroing
router.get('/counter-reset', (req, res) => {
  logger.info("[ENDPOINT] GET '/counter-reset'");
  const value = counter.reset();
  logger.info(`[COUNTER] zeroed ${value}`);
  res.json({ count: value });
});

module.exports = router;