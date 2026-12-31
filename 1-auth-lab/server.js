const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config({ quiet: true });

const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error(err));

app.use('/api', require('./routes/auth'));
app.use('/api', require('./routes/protected'));

app.listen(3000, () => console.log('Server running on port 3000'));
