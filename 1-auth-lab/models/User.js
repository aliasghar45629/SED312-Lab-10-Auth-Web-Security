const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  // Assessment Task 1: new role "manager"
  role: { type: String, enum: ['user', 'manager', 'admin'], default: 'user' },
});

module.exports = mongoose.model('User', UserSchema);
