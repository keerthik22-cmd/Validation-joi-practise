module.exports = (schema, property) => {
  return (req, res, next) => {
    if (!schema || typeof schema.validate !== 'function') {
      return res.status(500).json({
        error: 'Validation schema is missing or invalid'
      });
    }

    const { error, value } = schema.validate(req[property], {
      abortEarly: true,
      allowUnknown: false
    });

    if (error) {
      return res.status(400).json({
        error: error.details[0].message
      });
    }

    req[property] = value;
    next();
  };
  
};
