const { Router } = require('express');
const { validate } = require('../middlewares/validate');
const { registerSchema, loginSchema } = require('../validations/authValidation');
const authController = require('../controllers/authController');

const router = Router();

router.post('/login', validate(loginSchema), authController.login);
router.post('/register', validate(registerSchema), authController.register);

module.exports = router;
