const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

require('dotenv').config();

const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json()); // Allows parsing JSON

// MongoDB Connection
const uri = process.env.MONGO_URI;
mongoose.connect(uri);
const connection = mongoose.connection;
connection.once('open', () => {
    console.log("MongoDB database connection established successfully");
});

// API Routes
const questionsRouter = require('./routes/questions');
const usersRouter = require('./routes/users');
app.use('/api/questions', questionsRouter);
app.use('/api/users', usersRouter);


app.listen(port, () => {
    console.log(`Server is running on port: ${port}`);
});