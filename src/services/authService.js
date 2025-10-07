const userRepository = require('../repositories/userRepository');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

module.exports = {
    login: async (username, password) => {
        const user = await userRepository.findByUsername(username);
        const passwordIsValid = bcrypt.compareSync(password, user.password)

        if (!passwordIsValid) {
            const error = new Error("Invalid username or password");
            error.status = 401;
            throw error;
        }

        const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
            expiresIn: 86400 // 24 hours
        })


        return { user: user.username, token }
    },
    register: async (data) => {
        let { password } = data;
        const salt = bcrypt.genSaltSync(10);
        data.password = bcrypt.hashSync(password, salt);
        return await userRepository.create(data);
    },
}
