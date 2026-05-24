// Import Ad model
const Ad = require('../models/Ad');

// Get all ads
exports.getAll = async (req, res) => {
	try {
		res.json(await Ad.find().populate('author', 'login avatar phone'));
	} catch (err) {
		res.status(500).json({ message: err });
	}
};

// Get one ad by id
exports.getById = async (req, res) => {
	try {
		const ad = await Ad.findById(req.params.id).populate(
			'author',
			'login avatar phone',
		);
		if (!ad) res.status(404).json({ message: 'Not found' });
		else res.json(ad);
	} catch (err) {
		res.status(500).json({ message: err });
	}
};

// Search ads by phrase
exports.search = async (req, res) => {
	try {
		const ads = await Ad.find({
			title: { $regex: req.params.phrase, $options: 'i' },
		}).populate('author', 'login avatar phone');
		res.json(ads);
	} catch (err) {
		res.status(500).json({ message: err });
	}
};

// Add new ad
exports.addOne = async (req, res) => {
	try {
		if (!req.session.user)
			return res.status(401).json({ message: 'Not authorized' });
		const { title, content, price, location } = req.body;
		const newAd = new Ad({
			title,
			content,
			price,
			location,
			photo: req.file ? req.file.filename : null,
			author: req.session.user._id,
		});
		await newAd.save();
		res.json({ message: 'OK' });
	} catch (err) {
		res.status(500).json({ message: err });
	}
};

// Update ad by id
exports.updateOne = async (req, res) => {
	try {
		if (!req.session.user)
			return res.status(401).json({ message: 'Not authorized' });
		const ad = await Ad.findById(req.params.id);
		if (!ad) return res.status(404).json({ message: 'Not found' });
		if (ad.author.toString() !== req.session.user._id.toString())
			return res.status(403).json({ message: 'Forbidden' });
		const { title, content, price, location } = req.body;
		ad.title = title;
		ad.content = content;
		ad.price = price;
		ad.location = location;
		if (req.file) ad.photo = req.file.filename;
		await ad.save();
		res.json(ad);
	} catch (err) {
		res.status(500).json({ message: err });
	}
};

// Delete ad by id
exports.deleteOne = async (req, res) => {
	try {
		if (!req.session.user)
			return res.status(401).json({ message: 'Not authorized' });
		const ad = await Ad.findById(req.params.id);
		if (!ad) return res.status(404).json({ message: 'Not found' });
		if (ad.author.toString() !== req.session.user._id.toString())
			return res.status(403).json({ message: 'Forbidden' });
		await Ad.deleteOne({ _id: req.params.id });
		res.json(ad);
	} catch (err) {
		res.status(500).json({ message: err });
	}
};
