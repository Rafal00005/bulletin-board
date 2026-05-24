// Import express framework
const express = require('express');
// Create router
const router = express.Router();
// Import Users controller
const UsersController = require('../controllers/users.controller');

// Routes
router.post('/users/register', UsersController.register);
router.post('/users/login', UsersController.login);
router.post('/users/logout', UsersController.logout);
router.get('/users/me', UsersController.getMe);

module.exports = router;
