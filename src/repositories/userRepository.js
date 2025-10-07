const { User } = require('../models');

module.exports = {
    findByUsername: async (username) => {
        const user = await User.findOne({
            where: { username }
        });

        if (user === null) {
            let error = new Error("Invalid username or password");
            error.status = 401;
            throw error;
        }

        return user;
    },
    create: async (data) => {
        return await User.create(data);
    },
    findById: async (id) => {
        const user = await User.findByPk(id);
        if (user === null) {
            let error = new Error("User not found");
            error.status = 404;
            throw error;
        }

        return user;
    }
}