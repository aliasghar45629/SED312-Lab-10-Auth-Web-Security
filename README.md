# Lab 10 - Authentication, authorization and web security

- `1-auth-lab`: JWT login with user, manager and admin roles. Needs MongoDB. Copy `.env.example` to `.env`, then `npm install` and `node server.js`. Test with `npx newman run auth-lab.postman_collection.json`.
- `2-web-security-lab`: protection against XSS, CSRF and SQL injection. `npm install`, then `node server.js` (login: admin / admin). `node server.js --vulnerable` turns XSS protection off for the demo; use it only on your own PC.
