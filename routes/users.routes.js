const express = require('express');
const router = express.Router();
const UsersController = require('../controllers/users.controller');
const multer = require('multer');

const storage = multer.diskStorage({
	destination: (req, file, cb) => cb(null, 'uploads/'),
	filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname),
});
const upload = multer({ storage });

router.post(
	'/users/register',
	upload.single('avatar'),
	UsersController.register,
);
router.post('/users/login', UsersController.login);
router.post('/users/logout', UsersController.logout);
router.get('/users/me', UsersController.getMe);

module.exports = router;
