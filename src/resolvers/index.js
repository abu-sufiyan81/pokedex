const { GraphQLError } = require('graphql');
const PokeApiService = require('../services/pokeApiService');
const CollectionService = require('../services/collectionService');
const ValidationUtils = require('../utils/validation');

const pokeApiService = new PokeApiService();
const collectionService = new CollectionService();

const resolvers = {
  Query: {
    pokemon: async (_, { id, name }) => {
      if (!id && !name) {
        throw new GraphQLError('Either id or name must be provided', {
          extensions: {
            code: 'MISSING_REQUIRED_ARGUMENT',
            http: { status: 400 }
          }
        });
      }

      const identifier = id || name;
      ValidationUtils.validatePokemonIdentifier(identifier);
      
      return await pokeApiService.getPokemon(identifier);
    },

    searchPokemon: async (_, { input }) => {
      const { query, limit = 20, offset = 0 } = input;
      
      ValidationUtils.validatePagination(limit, offset);
      
      return await pokeApiService.searchPokemon({ query, limit, offset });
    },

    randomPokemon: async () => {
      return await pokeApiService.getRandomPokemon();
    },

    myCollection: async (_, { userId }) => {
      ValidationUtils.validateUserId(userId);
      
      return collectionService.getOrCreateCollection(userId);
    },

    collectionPokemon: async (_, { userId, pokemonId }) => {
      ValidationUtils.validateUserId(userId);
      ValidationUtils.validatePokemonId(pokemonId);

      const collectionPokemon = collectionService.getCollectionPokemon(userId, pokemonId);
      
      if (!collectionPokemon) {
        throw new GraphQLError('Pokemon not found in collection', {
          extensions: {
            code: 'POKEMON_NOT_IN_COLLECTION',
            http: { status: 404 }
          }
        });
      }

      return collectionPokemon;
    }
  },

  Mutation: {
    addPokemonToCollection: async (_, { userId, input }) => {
      const { pokemonId, nickname } = input;

      ValidationUtils.validateUserId(userId);
      ValidationUtils.validatePokemonId(pokemonId);
      ValidationUtils.validateNickname(nickname);

      let pokemon;
      try {
        pokemon = await pokeApiService.getPokemon(pokemonId);
      } catch (error) {
        throw new GraphQLError('Pokemon not found in PokeAPI', {
          extensions: {
            code: 'POKEMON_NOT_FOUND',
            http: { status: 404 }
          }
        });
      }

      return collectionService.addPokemonToCollection(userId, {
        pokemonId,
        pokemonName: pokemon.name,
        nickname
      });
    },

    removePokemonFromCollection: async (_, { userId, input }) => {
      const { pokemonId } = input;

      ValidationUtils.validateUserId(userId);
      ValidationUtils.validatePokemonId(pokemonId);

      return collectionService.removePokemonFromCollection(userId, pokemonId);
    },

    updatePokemonNickname: async (_, { userId, pokemonId, nickname }) => {
      ValidationUtils.validateUserId(userId);
      ValidationUtils.validatePokemonId(pokemonId);
      ValidationUtils.validateNickname(nickname);

      return collectionService.updatePokemonNickname(userId, pokemonId, nickname);
    },

    clearCollection: async (_, { userId }) => {
      ValidationUtils.validateUserId(userId);

      return collectionService.clearCollection(userId);
    }
  },

  CollectionPokemon: {
    pokemon: async (parent) => {
      try {
        return await pokeApiService.getPokemon(parent.pokemonId);
      } catch (error) {
        console.warn(`Failed to fetch Pokemon data for ID ${parent.pokemonId}:`, error.message);
        return null;
      }
    }
  }
};

module.exports = resolvers;
