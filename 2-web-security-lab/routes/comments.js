const express = require('express');
const xss = require('xss');
const db = require('../db');
const router = express.Router();

// Only logged-in users may see or post comments
router.use((req, res, next) => (req.session.user ? next() : res.redirect('/auth/login')));

router.get('/', (req, res) => {
  db.all('SELECT * FROM comments', [], (err, rows) => {
    res.render('comment', { comments: rows, csrfToken: req.csrfToken() });
  });
});

router.post('/add', (req, res) => {
  const comment = String(req.body.comment || '');
  const content = req.app.locals.vulnerable ? comment : xss(comment); // xss() neutralises scripts
  db.run('INSERT INTO comments (content) VALUES (?)', [content], () => res.redirect('/comments'));
});

module.exports = router;
