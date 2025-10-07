const { sendError } = require('../helpers/apiResponse');

const errorHandler = (err, req, res, next) => {
  console.error(err);
  sendError(res, err.message, 'An error occurred', err.status || 500);
};

module.exports = { errorHandler };