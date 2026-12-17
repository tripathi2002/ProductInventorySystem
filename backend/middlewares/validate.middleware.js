exports.validate = (schema, property = 'body') => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req[property], {
      abortEarly: false
    });

    if (error) {
      return res.status(400).json({
        message: 'Validation error',
        errors: error.details.map(d => d.message)
      });
    }

    // Replace request data with validated & sanitized values.
    // In Express 5 req.query is a getter, so a plain assignment is ignored
    // and the defaults/conversions from the schema would be lost.
    Object.defineProperty(req, property, {
      value,
      writable: true,
      configurable: true,
      enumerable: true
    });
    next();
  };
};
