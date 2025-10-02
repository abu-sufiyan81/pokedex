const Joi = require('joi');
require('dotenv').config();

const configSchema = Joi.object({
  PORT: Joi.number().port().default(4000),
  NODE_ENV: Joi.string().valid('development', 'production', 'test').default('development'),
  POKEAPI_BASE_URL: Joi.string().uri().default('https://pokeapi.co/api/v2'),
  GRAPHQL_INTROSPECTION: Joi.boolean().default(true),
  GRAPHQL_PLAYGROUND: Joi.boolean().default(true)
});

const { error, value: config } = configSchema.validate({
  PORT: process.env.PORT,
  NODE_ENV: process.env.NODE_ENV,
  POKEAPI_BASE_URL: process.env.POKEAPI_BASE_URL,
  GRAPHQL_INTROSPECTION: process.env.GRAPHQL_INTROSPECTION === 'true',
  GRAPHQL_PLAYGROUND: process.env.GRAPHQL_PLAYGROUND === 'true'
});

if (error) {
  throw new Error(`Configuration validation error: ${error.message}`);
}

module.exports = {
  port: config.PORT,
  nodeEnv: config.NODE_ENV,
  pokeApiBaseUrl: config.POKEAPI_BASE_URL,
  graphql: {
    introspection: config.GRAPHQL_INTROSPECTION,
    playground: config.GRAPHQL_PLAYGROUND
  },
  isDevelopment: config.NODE_ENV === 'development',
  isProduction: config.NODE_ENV === 'production',
  isTest: config.NODE_ENV === 'test'
};
