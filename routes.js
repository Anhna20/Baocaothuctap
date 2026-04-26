const express = require('express');
const router = express.Router();

router.use(require('./routes/auth'));
router.use(require('./routes/employees'));
router.use(require('./routes/operations'));
router.use(require('./routes/reports'));

module.exports = router;
