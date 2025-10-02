const express = require('express');
const config = require('../config');
const { version } = require('../../package.json');

const router = express.Router();

router.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    version,
    environment: config.nodeEnv
  });
});

router.get('/', (req, res) => {
  res.json({
    message: 'Pokédex GraphQL API',
    version,
    graphqlEndpoint: '/graphql',
    healthEndpoint: '/health',
    environment: config.nodeEnv,
    documentation: {
      playground: config.graphql.playground ? `http://localhost:${config.port}/graphql` : 'Disabled',
      introspection: config.graphql.introspection ? 'Enabled' : 'Disabled'
    }
  });
});

router.use('*', (req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: 'The requested endpoint does not exist',
    availableEndpoints: [
      'GET /',
      'GET /health',
      'POST /graphql'
    ]
  });
});

module.exports = router;
