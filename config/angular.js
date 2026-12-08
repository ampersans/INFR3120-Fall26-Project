const express = require('express');
const path = require('path');
const router = express.Router();
const dist = path.join(__dirname, '../frontend/dist/web-project');

// Angular files from the existing Express server.
router.use(express.static(dist, { index: false }));

//  including direct visits and refreshes.
router.get(['/', '/login', '/register', '/add', '/edit/:id'], (req, res, next) => {
    res.sendFile(path.join(dist, 'index.html'), err => {
        if (err) next(err);
    });
});

module.exports = router;
