const bookService = require('../services/bookService');
const { sendSuccess } = require('../helpers/apiResponse');

module.exports = {
    getAllBooks: async (req, res, next) => {
        try {
            const page = parseInt(req.query.page) || 1;
            const pageSize = parseInt(req.query.page_size) || 10;
            const { title, author, year } = req.query; // filter parameters

            const books = await bookService.getAllBooks(page, pageSize, { title, author, year });
            sendSuccess(res, books, "Books retrieved successfully");
        } catch (error) {
            next(error);
        }
    },
    getBookById: async (req, res, next) => {
        try {
            const id = req.params.id;
            const book = await bookService.getBookById(id);
            sendSuccess(res, book, "Book retrieved successfully");
        } catch (error) {
            next(error);
        }
    },
    createBook: async (req, res, next) => {
        try {
            const { title, author, year } = req.body;
            const newBook = await bookService.createBook({ title, author, year });
            sendSuccess(res, newBook, "Book created successfully", 201);
        } catch (error) {
            next(error);
        }
    },
    updateBook: async (req, res, next) => {
        try {
            const id = req.params.id;
            const { title, author, year } = req.body;
            const updatedBook = await bookService.updateBook(id, { title, author, year });
            sendSuccess(res, updatedBook, "Book updated successfully");
        } catch (error) {
            next(error);
        }
    },
    deleteBook: async (req, res, next) => {
        try {
            const id = req.params.id;
            const { title: bookTitle } = await bookService.deleteBook(id);
            sendSuccess(res, {}, `Book with title "${bookTitle}" deleted successfully`);
        } catch (error) {
            next(error);
        }
    },
}