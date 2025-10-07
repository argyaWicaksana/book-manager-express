const authService = require('../services/authService');
const { sendSuccess } = require('../helpers/apiResponse');

const authController = {
    login: async (req, res, next) => {
        try {
            const { username, password } = req.body;

            const { user, token } = await authService.login(username, password);

            sendSuccess(res, { user, token }, "Login successful");
        } catch (error) {
            next(error);
        }
    },
    register: async (req, res, next) => {
        try {
            const { username, password } = req.body;
            const newUser = authService.register({ username, password });
            sendSuccess(res, newUser, "User created successfully", 201);
        } catch (error) {
            next(error);
        }
    }
}

module.exports = authController;