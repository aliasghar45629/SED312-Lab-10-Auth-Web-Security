// Runs the same login attack against an unsafe and a safe query (in-memory DB).
const db = require('./db');

const username = 'admin';
const password = "' OR '1'='1";

const unsafeSql = `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`;
console.log('Unsafe query:', unsafeSql);
db.get(unsafeSql, (err, user) => {
  console.log('  ->', user ? `LOGGED IN as ${user.username} (attack worked)` : 'login refused');

  const safeSql = 'SELECT * FROM users WHERE username = ? AND password = ?';
  console.log('Safe query:  ', safeSql);
  db.get(safeSql, [username, password], (err2, user2) => {
    console.log('  ->', user2 ? `LOGGED IN as ${user2.username}` : 'login refused (attack blocked)');
  });
});
