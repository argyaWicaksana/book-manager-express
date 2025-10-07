const { Router } = require('express');
const { validate } = require('../middlewares/validate');
const { loginRegisterSchema } = require('../validations/authValidation');
const authController = require('../controllers/authController');

const router = Router();

router.post('/login', validate(loginRegisterSchema), authController.login);
router.post('/register', validate(loginRegisterSchema), authController.register);

module.exports = router;
