const { Router } = require('express');
const { validate } = require('../middlewares/validate');
const { verifyToken } = require('../middlewares/auth');
const { bookCreateUpdateSchema } = require('../validations/bookValidation');
const bookController = require('../controllers/bookController');

const router = Router();

router.get('/', verifyToken, bookController.getAllBooks)
router.get('/:id', verifyToken, bookController.getBookById)
router.post('/', verifyToken, validate(bookCreateUpdateSchema), bookController.createBook)
router.put('/:id', verifyToken, validate(bookCreateUpdateSchema), bookController.updateBook)
router.delete('/:id', verifyToken, bookController.deleteBook)

module.exports = router;
