const { GraphQLError } = require('graphql');
const _ = require('lodash');

class CollectionService {
  constructor() {
    this.collections = new Map();
  }

  getOrCreateCollection(userId) {
    if (!userId) {
      throw new GraphQLError('User ID is required', {
        extensions: {
          code: 'INVALID_USER_ID',
          http: { status: 400 }
        }
      });
    }

    if (!this.collections.has(userId)) {
      const newCollection = {
        id: `collection_${userId}`,
        userId,
        pokemon: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      this.collections.set(userId, newCollection);
    }

    return this.collections.get(userId);
  }

  addPokemonToCollection(userId, { pokemonId, pokemonName, nickname }) {
    const collection = this.getOrCreateCollection(userId);

    const existingPokemon = collection.pokemon.find(p => p.pokemonId === pokemonId);
    if (existingPokemon) {
      throw new GraphQLError('Pokemon is already in your collection', {
        extensions: {
          code: 'POKEMON_ALREADY_IN_COLLECTION',
          http: { status: 409 }
        }
      });
    }

    const collectionPokemon = {
      pokemonId,
      pokemonName,
      addedAt: new Date().toISOString(),
      nickname: nickname || null
    };

    collection.pokemon.push(collectionPokemon);
    collection.updatedAt = new Date().toISOString();

    this.collections.set(userId, collection);
    return collectionPokemon;
  }

  removePokemonFromCollection(userId, pokemonId) {
    const collection = this.getOrCreateCollection(userId);

    const initialLength = collection.pokemon.length;
    collection.pokemon = collection.pokemon.filter(p => p.pokemonId !== pokemonId);

    if (collection.pokemon.length === initialLength) {
      throw new GraphQLError('Pokemon not found in your collection', {
        extensions: {
          code: 'POKEMON_NOT_IN_COLLECTION',
          http: { status: 404 }
        }
      });
    }

    collection.updatedAt = new Date().toISOString();
    this.collections.set(userId, collection);
    return true;
  }

  updatePokemonNickname(userId, pokemonId, nickname) {
    const collection = this.getOrCreateCollection(userId);

    const pokemon = collection.pokemon.find(p => p.pokemonId === pokemonId);
    if (!pokemon) {
      throw new GraphQLError('Pokemon not found in your collection', {
        extensions: {
          code: 'POKEMON_NOT_IN_COLLECTION',
          http: { status: 404 }
        }
      });
    }

    pokemon.nickname = nickname;
    collection.updatedAt = new Date().toISOString();

    this.collections.set(userId, collection);
    return pokemon;
  }

  getCollectionPokemon(userId, pokemonId) {
    const collection = this.getOrCreateCollection(userId);
    return collection.pokemon.find(p => p.pokemonId === pokemonId) || null;
  }

  clearCollection(userId) {
    const collection = this.getOrCreateCollection(userId);
    collection.pokemon = [];
    collection.updatedAt = new Date().toISOString();

    this.collections.set(userId, collection);
    return true;
  }

  getCollectionStats(userId) {
    const collection = this.getOrCreateCollection(userId);
    
    const stats = {
      totalPokemon: collection.pokemon.length,
      pokemonWithNicknames: collection.pokemon.filter(p => p.nickname).length,
      oldestPokemon: collection.pokemon.length > 0 
        ? _.minBy(collection.pokemon, 'addedAt') 
        : null,
      newestPokemon: collection.pokemon.length > 0 
        ? _.maxBy(collection.pokemon, 'addedAt') 
        : null
    };

    return stats;
  }

  isPokemonInCollection(userId, pokemonId) {
    const collection = this.getOrCreateCollection(userId);
    return collection.pokemon.some(p => p.pokemonId === pokemonId);
  }

  getAllCollections() {
    return Array.from(this.collections.values());
  }

  deleteCollection(userId) {
    return this.collections.delete(userId);
  }

  getCollectionCount() {
    return this.collections.size;
  }

  isValidUserId(userId) {
    return typeof userId === 'string' && userId.length > 0 && userId.length <= 100;
  }

  isValidPokemonId(pokemonId) {
    return typeof pokemonId === 'number' && pokemonId > 0 && pokemonId <= 1010;
  }

  isValidNickname(nickname) {
    if (!nickname) return true;
    return typeof nickname === 'string' && nickname.length > 0 && nickname.length <= 50;
  }
}

module.exports = CollectionService;
