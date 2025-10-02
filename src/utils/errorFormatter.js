const config = require('../config');

function formatError(formattedError, error) {
  if (config.isDevelopment) {
    console.error('GraphQL Error Details:', {
      message: error.message,
      locations: error.locations,
      path: error.path,
      extensions: error.extensions,
      stack: error.stack
    });
  }

  return {
    message: formattedError.message,
    locations: formattedError.locations,
    path: formattedError.path,
    extensions: {
      code: formattedError.extensions?.code || 'INTERNAL_ERROR',
      http: formattedError.extensions?.http || { status: 500 }
    }
  };
}

module.exports = { formatError };
