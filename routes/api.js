const express = require('express');
const router = express.Router();

/* Cross-site request protection */
router.use((req, res, next) => {
    if (!['GET', 'HEAD', 'OPTIONS'].includes(req.method) && req.get('sec-fetch-site') === 'cross-site') {
        return res.status(403).json({ message: 'Cross-site request refused.' });
    }
    next();
});

/* API Routes */
router.use(require('./index').apiRouter);
router.use(require('./books').apiRouter);

router.use((err, req, res, next) => {
    console.error(err);
    if (err.name === 'ValidationError' || err.name === 'CastError' || err.name === 'MissingPasswordError') {
        return res.status(400).json({ message: err.message });
    }
    res.status(500).json({ message: 'Error on Server' });
});
module.exports = router;
