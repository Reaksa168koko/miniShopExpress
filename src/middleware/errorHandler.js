const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  if (err.statusCode) {
    return res.status(err.statusCode).json({ message: err.message });
  }
  
  if (err.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid ID format' });
  }

  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || "field";
    return res.status(409).json({ message: `${field} already exists` });
  }
  
  if (err.name === 'ValidationError') {
    const messages = Object.values(err.errors).map(e => e.message);
    return res.status(400).json({ message: messages.join(', ') });
  }
  
  res.status(500).json({ message: err.message || 'Internal Server Error' });
};

module.exports = errorHandler;
