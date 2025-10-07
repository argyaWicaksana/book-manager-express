const bookRepository = require('../repositories/bookRepository');

module.exports = {
    getAllBooks: async (page = 0, pageSize = 10, filter = {}) => {
        // TODO: test filter
        console.log("filter", filter)
        const { rows: data, count: total } = await bookRepository.findAll(page, pageSize, filter);
        return { data, total };
    },
    getBookById: async (id) => {
        return await bookRepository.findById(id);
    },
    createBook: async (data) => {
        return await bookRepository.create(data);
    },
    updateBook: async (id, data) => {
        return await bookRepository.update(id, data);
    },
    deleteBook: async (id) => {
        return await bookRepository.delete(id);
    },
}