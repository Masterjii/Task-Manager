const { sendError } = require('../utils/apiResponse');

const errorHandler = (err, _req, res, _next) => {
  const statusCode = err.statusCode || err.status || 500;
  const message = statusCode === 500 ? 'Internal server error' : err.message;

  if (statusCode === 500) {
    console.error(err);
  }

  return sendError(res, statusCode, message, err.details);
};

module.exports = { errorHandler };
