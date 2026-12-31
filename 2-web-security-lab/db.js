const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database(':memory:'); // In-memory DB for lab

db.serialize(() => {
  db.run('CREATE TABLE users (id INTEGER PRIMARY KEY, username TEXT, password TEXT)');
  db.run('CREATE TABLE comments (id INTEGER PRIMARY KEY, content TEXT)');
  db.run("INSERT INTO users (username, password) VALUES ('admin', 'admin')"); // lab only: real apps hash passwords
});

module.exports = db;
