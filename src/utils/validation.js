const { GraphQLError } = require('graphql');

class ValidationUtils {
  static validateUserId(userId) {
    if (!userId || typeof userId !== 'string' || userId.length === 0 || userId.length > 100) {
      throw new GraphQLError('Invalid user ID', {
        extensions: {
          code: 'INVALID_USER_ID',
          http: { status: 400 }
        }
      });
    }
  }

  static validatePokemonId(pokemonId) {
    if (!pokemonId || typeof pokemonId !== 'number' || pokemonId <= 0 || pokemonId > 1010) {
      throw new GraphQLError('Invalid Pokemon ID', {
        extensions: {
          code: 'INVALID_POKEMON_ID',
          http: { status: 400 }
        }
      });
    }
  }

  static validatePokemonIdentifier(identifier) {
    if (!identifier) {
      throw new GraphQLError('Pokemon identifier is required', {
        extensions: {
          code: 'MISSING_POKEMON_IDENTIFIER',
          http: { status: 400 }
        }
      });
    }

    if (typeof identifier === 'number') {
      if (identifier <= 0 || identifier > 1010) {
        throw new GraphQLError('Invalid Pokemon ID', {
          extensions: {
            code: 'INVALID_POKEMON_ID',
            http: { status: 400 }
          }
        });
      }
    } else if (typeof identifier === 'string') {
      if (identifier.length === 0 || !/^[a-zA-Z0-9-]+$/.test(identifier)) {
        throw new GraphQLError('Invalid Pokemon name', {
          extensions: {
            code: 'INVALID_POKEMON_NAME',
            http: { status: 400 }
          }
        });
      }
    } else {
      throw new GraphQLError('Pokemon identifier must be a number or string', {
        extensions: {
          code: 'INVALID_POKEMON_IDENTIFIER_TYPE',
          http: { status: 400 }
        }
      });
    }
  }

  static validateNickname(nickname) {
    if (nickname && (typeof nickname !== 'string' || nickname.length === 0 || nickname.length > 50)) {
      throw new GraphQLError('Invalid nickname', {
        extensions: {
          code: 'INVALID_NICKNAME',
          http: { status: 400 }
        }
      });
    }
  }

  static validatePagination(limit, offset) {
    if (limit && (typeof limit !== 'number' || limit <= 0 || limit > 100)) {
      throw new GraphQLError('Limit must be between 1 and 100', {
        extensions: {
          code: 'INVALID_LIMIT',
          http: { status: 400 }
        }
      });
    }

    if (offset && (typeof offset !== 'number' || offset < 0)) {
      throw new GraphQLError('Offset cannot be negative', {
        extensions: {
          code: 'INVALID_OFFSET',
          http: { status: 400 }
        }
      });
    }
  }

  static validateRequiredArgs(args, requiredFields) {
    const missingFields = requiredFields.filter(field => 
      args[field] === undefined || args[field] === null
    );

    if (missingFields.length > 0) {
      throw new GraphQLError(`Missing required arguments: ${missingFields.join(', ')}`, {
        extensions: {
          code: 'MISSING_REQUIRED_ARGUMENTS',
          http: { status: 400 },
          missingFields
        }
      });
    }
  }
}

module.exports = ValidationUtils;
