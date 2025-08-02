const express = require('express');
const router = express.Router();
const { register, login, editProfile, getProfile, getAllUsers, deleteUser } = require('../controllers/userController');
const auth = require('../middleware/auth');

router.post('/register', register);
router.post('/login', login);
router.put('/profile', auth, editProfile);
router.get('/profile', auth, getProfile);
router.get('/', getAllUsers);
router.delete('/profile', auth, deleteUser);

module.exports = router;