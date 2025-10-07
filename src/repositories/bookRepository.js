const { Book, Sequelize } = require('../models');
const { Op } = Sequelize;

module.exports = {
    findAll: async (page = 1, pageSize = 10, filter = {}) => {
        let offset = (page - 1) * pageSize;

        return await Book.findAndCountAll({
            where: {
                ...(filter.title ? {
                    title: {
                        [Op.substring]: filter.title
                    }
                } : {}),
                ...(filter.author ? {
                    author: {
                        [Op.substring]: filter.author
                    }
                } : {}),
                ...(filter.year ? {
                    year: filter.year
                } : {}),
            },
            offset,
            limit: pageSize,
            order: [['created_at', 'desc']]
        });
    },
    findById: async (id) => {
        const book = await Book.findByPk(id);
        if (!book) {
            let error = new Error("Book not found");
            error.status = 404;
            throw error;
        }
        return book;
    },
    create: async (data) => {
        return await Book.create(data);
    },
    update: async (id, data) => {
        const book = await Book.findByPk(id);
        if (!book) {
            let error = new Error("Book not found");
            error.status = 404;
            throw error;
        }
        return await book.update(data);
    },
    delete: async (id) => {
        const book = await Book.findByPk(id);
        if (!book) {
            let error = new Error("Book not found");
            error.status = 404;
            throw error;
        }
        return await book.destroy();
    }
}