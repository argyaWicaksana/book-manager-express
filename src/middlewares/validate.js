const { z } = require('zod');
const { sendError } = require('../helpers/apiResponse');

const validate = (schemaReqBody) => {
    return (req, res, next) => {
        try {
            req.body = schemaReqBody.parse(req.body);
            next();
        } catch (error) {
            if (error instanceof z.ZodError) {
                error.message = JSON.parse(error.message)
            }
            sendError(res, error.message, 'Data input invalid', 400);
        }
    }
}

module.exports = { validate }