const User = require('../models/User');
const bcrypt = require('bcrypt');

// Register
exports.register = async (req, res) => {
	try {
		const { login, password, phone } = req.body;
		const hashedPassword = await bcrypt.hash(password, 10);
		const newUser = new User({
			login,
			password: hashedPassword,
			phone,
			avatar: req.file ? req.file.filename : null,
		});
		await newUser.save();
		res.json({ message: 'OK' });
	} catch (err) {
		res.status(500).json({ message: err });
	}
};

// Login
exports.login = async (req, res) => {
	try {
		const { login, password } = req.body;
		const user = await User.findOne({ login });
		if (!user) return res.status(404).json({ message: 'User not found' });
		const match = await bcrypt.compare(password, user.password);
		if (!match) return res.status(401).json({ message: 'Wrong password' });
		req.session.user = { _id: user._id, login: user.login };
		res.json({ message: 'OK' });
	} catch (err) {
		res.status(500).json({ message: err });
	}
};

// Logout
exports.logout = async (req, res) => {
	try {
		req.session.destroy();
		res.json({ message: 'OK' });
	} catch (err) {
		res.status(500).json({ message: err });
	}
};

// Get logged in user
exports.getMe = async (req, res) => {
	try {
		if (!req.session.user)
			return res.status(401).json({ message: 'Not authorized' });
		const user = await User.findById(req.session.user._id);
		res.json(user);
	} catch (err) {
		res.status(500).json({ message: err });
	}
};
