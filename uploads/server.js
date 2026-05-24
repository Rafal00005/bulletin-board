const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const session = require('express-session');
require('dotenv').config();

// Import routes
const adsRoutes = require('./routes/ads.routes');
const usersRoutes = require('./routes/users.routes');

// Create express app
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use(
	session({
		secret: process.env.SESSION_SECRET,
		resave: false,
		saveUninitialized: false,
	}),
);

app.use('/api', adsRoutes);
app.use('/api', usersRoutes);
app.use('/uploads', express.static('uploads'));

app.use((req, res) => {
	res.status(404).send({ message: 'Not found...' });
});

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URL);
const db = mongoose.connection;

db.once('open', () => {
	console.log('Connected to the database');
});

db.on('error', (err) => console.log('Error ' + err));

// Start server
app.listen(8000, () => {
	console.log('Server is running on port: 8000');
});
