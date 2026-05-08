const validateRequest = (validator) => (req, _res, next) => {
  const error = validator(req);

  if (error) {
    return next(error);
  }

  return next();
};

module.exports = { validateRequest };
