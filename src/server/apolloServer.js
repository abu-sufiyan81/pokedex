const { ApolloServer } = require('@apollo/server');
const { ApolloServerPluginDrainHttpServer } = require('@apollo/server/plugin/drainHttpServer');
const config = require('../config');
const typeDefs = require('../schema/typeDefs');
const resolvers = require('../resolvers');
const loggingPlugin = require('../plugins/loggingPlugin');
const { formatError } = require('../utils/errorFormatter');

function createApolloServer(httpServer) {
  return new ApolloServer({
    typeDefs,
    resolvers,
    introspection: config.graphql.introspection,
    plugins: [
      ApolloServerPluginDrainHttpServer({ httpServer }),
      
      loggingPlugin
    ],
    formatError,
    context: ({ req, res }) => ({
      req,
      res,
      timestamp: new Date().toISOString(),
    })
  });
}

module.exports = { createApolloServer };
