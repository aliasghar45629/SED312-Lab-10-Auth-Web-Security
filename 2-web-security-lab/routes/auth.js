const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/login', (req, res) => {
  res.render('login', { csrfToken: req.csrfToken(), error: null });
});

router.post('/login', (req, res) => {
  const { username, password } = req.body;
  // The ? placeholders keep user input out of the SQL text (no SQL injection)
  db.get('SELECT * FROM users WHERE username = ? AND password = ?', [username, password], (err, user) => {
    if (user) {
      req.session.user = user.username;
      return res.redirect('/comments');
    }
    res.status(401).render('login', { csrfToken: req.csrfToken(), error: 'Invalid credentials' });
  });
});

module.exports = router;
