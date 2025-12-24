const express = require('express');
const validateToken = require('../middlewares/validateTokenHandler');

const router = express.Router();

const {registerUser,loginUser,currentUser} = require('../controllers/userControllers');

router.post("/register",registerUser);

router.post("/login",loginUser);

router.get("/current",validateToken,currentUser);

module.exports = router;