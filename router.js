const { Router } = require('express');
const controller = require('./controller');
const router = new Router();

router.post('/registration', controller.registration);
router.get('/login', controller.login);

module.exports = router;