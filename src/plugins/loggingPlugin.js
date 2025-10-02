const config = require('../config');

const loggingPlugin = {
  async requestDidStart() {
    return {
      async didResolveOperation(requestContext) {
        if (config.isDevelopment) {
          console.log(`GraphQL Operation: ${requestContext.request.operationName || 'Anonymous'}`);
        }
      },
      
      async didEncounterErrors(requestContext) {
        console.error('GraphQL Errors:', requestContext.errors);
      },
      
      async willSendResponse(requestContext) {
        if (config.isDevelopment) {
          const { request, response } = requestContext;
          const operationName = request.operationName || 'Anonymous';
          const hasErrors = response.body.singleResult?.errors?.length > 0;
          
          console.log(`Response for ${operationName}: ${hasErrors ? 'ERROR' : 'SUCCESS'}`);
        }
      }
    };
  }
};

module.exports = loggingPlugin;
