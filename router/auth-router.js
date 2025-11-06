const express = require('express');
const router = express.Router();
const authcontroller = require("../controllers/auth-controllers");

router.route('/').get(authcontroller.home);
router.route('/register').post(authcontroller.register);
router.route('/login').post(authcontroller.login);

module.exports = router;
