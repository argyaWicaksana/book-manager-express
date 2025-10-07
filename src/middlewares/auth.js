const jwt = require('jsonwebtoken');
const userRepository = require('../repositories/userRepository');

module.exports = {
    verifyToken: (req, res, next) => {
        const authHeader = req.headers['authorization'];
        const token = authHeader && authHeader.split(' ')[1];

        if (!token) {
            const err = new Error('Unauthorized - token not provided');
            err.status = 401;
            throw err;
        }

        jwt.verify(token, process.env.JWT_SECRET, async (err, decode) => {
            try {

                if (err) {
                    const error = new Error('Unauthorized - token invalid');
                    error.status = 401;
                    throw error;
                }

                const user = await userRepository.findById(decode.id);
                req.userId = user.id
                next();
            } catch (error) {
                sendError(res, error.message, 'Authentication failed', error.status || 500);
            }
        });
    }
}