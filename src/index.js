const { expressMiddleware } = require('@apollo/server/express4');
const express = require('express');
const http = require('http');
const cors = require('cors');
const config = require('./config');
const { createApolloServer } = require('./server/apolloServer');
const routes = require('./routes');
const { globalErrorHandler } = require('./middleware/errorHandler');

async function startServer() {
  const app = express();
  
  const httpServer = http.createServer(app);

  const server = createApolloServer(httpServer);

  await server.start();

  app.use(
    '/graphql',
    cors({
      origin: config.isDevelopment ? true : process.env.ALLOWED_ORIGINS?.split(',') || false,
      credentials: true
    }),
    express.json({ limit: '10mb' }),
    expressMiddleware(server, {
      context: async ({ req, res }) => ({
        req,
        res,
        timestamp: new Date().toISOString()
      })
    })
  );

  app.use(routes);

  app.use(globalErrorHandler);

  await new Promise((resolve) => {
    httpServer.listen({ port: config.port }, resolve);
  });

  console.log(`Pokédex GraphQL API ready!`);
  console.log(`Server: http://localhost:${config.port}`);
  console.log(`GraphQL Playground: http://localhost:${config.port}/graphql`);
  console.log(`Health Check: http://localhost:${config.port}/health`);
  console.log(`Environment: ${config.nodeEnv}`);
  
  return { server, app, httpServer };
}

process.on('SIGINT', async () => {
  console.log('\n Received SIGINT. Shutting down gracefully...');
  process.exit(0);
});

process.on('SIGTERM', async () => {
  console.log('\n Received SIGTERM. Shutting down gracefully...');
  process.exit(0);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(1);
});

process.on('uncaughtException', (error) => {
  console.error('Uncaught Exception:', error);
  process.exit(1);
});

if (require.main === module) {
  startServer().catch((error) => {
    console.error('Failed to start server:', error);
    process.exit(1);
  });
}

module.exports = { startServer };
