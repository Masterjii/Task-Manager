const AppError = require('../errors/AppError');

const notFoundHandler = (req, _res, next) => {
  next(new AppError(`Route ${req.originalUrl} not found`, 404));
};

module.exports = { notFoundHandler };
