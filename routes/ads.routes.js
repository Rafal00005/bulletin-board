const express = require('express');
const router = express.Router();
const AdsController = require('../controllers/ads.controller');
const multer = require('multer');

const storage = multer.diskStorage({
	destination: (req, file, cb) => cb(null, 'uploads/'),
	filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname),
});
const upload = multer({ storage });

router.get('/ads', AdsController.getAll);
router.get('/ads/search/:phrase', AdsController.search);
router.get('/ads/:id', AdsController.getById);
router.post('/ads', upload.single('photo'), AdsController.addOne);
router.put('/ads/:id', upload.single('photo'), AdsController.updateOne);
router.delete('/ads/:id', AdsController.deleteOne);

module.exports = router;
