const express = require('express');
const router = express.Router();
const leadRoutes = require('./leadRoutes');

router.use('/leads', leadRoutes);

module.exports = router;
