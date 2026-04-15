require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const userRoute = require('./Routes/userRoute');
const boardRoute = require('./Routes/boardRoute');
const listRoute = require('./Routes/listRoute');
const cardRoute = require('./Routes/cardRoute');
const auth = require('./Middlewares/auth');

const app = express();

// ✅ CORS FIX (frontend runs on 3000)
app.use(cors({
  origin: ['http://localhost:3000', 'http://192.168.56.1:3000'],
  credentials: true
}));

app.use(express.json());

// ✅ PUBLIC ROUTES (no auth)
app.use('/user', userRoute);

// ✅ PROTECTED ROUTES (auth applied here only)
app.use('/board', auth.verifyToken, boardRoute);
app.use('/list', auth.verifyToken, listRoute);
app.use('/card', auth.verifyToken, cardRoute);

// ✅ DATABASE
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('Database connection is successful!'))
  .catch((err) => {
    console.log('Database connection failed!');
    console.log(err);
  });

// ✅ DEFAULT ROUTE
app.get('/', (req, res) => {
  res.send('API is running...');
});

// ✅ SERVER
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is online! Port: ${PORT}`);
});