const config = require('../config');

function globalErrorHandler(error, req, res, next) {
  console.error('Unhandled Express Error:', error);
  
  res.status(500).json({
    error: 'Internal Server Error',
    message: config.isDevelopment ? error.message : 'Something went wrong',
    ...(config.isDevelopment && { stack: error.stack })
  });
}

module.exports = { globalErrorHandler };