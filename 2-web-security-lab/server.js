// Secure version. Start with "node server.js".
// "node server.js --vulnerable" turns the XSS protections off for the demo.
const express = require('express');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const session = require('express-session');
const csurf = require('csurf');
const path = require('path');

const app = express();
const vulnerable = process.argv.includes('--vulnerable');
app.locals.vulnerable = vulnerable;

// helmet's Content-Security-Policy also blocks inline scripts, so it has to be
// off for the XSS demo to work at all.
app.use(helmet({ contentSecurityPolicy: vulnerable ? false : undefined }));
app.use(cookieParser());
app.use(session({ secret: 'labSecret', resave: false, saveUninitialized: true }));
app.use(express.urlencoded({ extended: true }));
app.use(csurf({ cookie: true })); // CSRF protection

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.get('/', (req, res) => res.redirect('/auth/login'));
app.use('/auth', require('./routes/auth'));
app.use('/comments', require('./routes/comments'));

// Missing or wrong CSRF token
app.use((err, req, res, next) => {
  if (err.code !== 'EBADCSRFTOKEN') return next(err);
  res.status(403).send('<h1>403 Forbidden</h1><p>Invalid CSRF token</p>');
});

app.listen(3000, '127.0.0.1', () =>
  console.log(`Server running on http://localhost:3000 (${vulnerable ? 'VULNERABLE demo' : 'secure'})`));
