const axios = require('axios');
const { GraphQLError } = require('graphql');

class PokeApiService {
  constructor() {
    this.baseURL = process.env.POKEAPI_BASE_URL || 'https://pokeapi.co/api/v2';
    this.client = axios.create({
      baseURL: this.baseURL,
      timeout: 10000,
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'Pokedex-GraphQL-API/1.0.0'
      }
    });

    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 404) {
          throw new GraphQLError('Pokemon not found', {
            extensions: {
              code: 'POKEMON_NOT_FOUND',
              http: { status: 404 }
            }
          });
        }
        
        if (error.code === 'ECONNABORTED') {
          throw new GraphQLError('Request timeout - PokeAPI is not responding', {
            extensions: {
              code: 'EXTERNAL_API_TIMEOUT',
              http: { status: 503 }
            }
          });
        }

        throw new GraphQLError('Failed to fetch data from PokeAPI', {
          extensions: {
            code: 'EXTERNAL_API_ERROR',
            http: { status: 503 }
          }
        });
      }
    );
  }

  async getPokemon(identifier) {
    try {
      const response = await this.client.get(`/pokemon/${identifier.toString().toLowerCase()}`);
      return this.transformPokemonData(response.data);
    } catch (error) {
      throw error;
    }
  }

  async searchPokemon({ query, limit = 20, offset = 0 }) {
    try {
      const response = await this.client.get(`/pokemon?limit=${limit}&offset=${offset}`);
      
      let results = response.data.results;
      
      if (query) {
        const searchTerm = query.toLowerCase();
        results = results.filter(pokemon => 
          pokemon.name.toLowerCase().includes(searchTerm)
        );
      }

      return {
        count: query ? results.length : response.data.count,
        results: results
      };
    } catch (error) {
      throw error;
    }
  }

  async getRandomPokemon() {
    try {
      const randomId = Math.floor(Math.random() * 1010) + 1;
      return await this.getPokemon(randomId);
    } catch (error) {
      for (let i = 0; i < 3; i++) {
        try {
          const randomId = Math.floor(Math.random() * 151) + 1;
          return await this.getPokemon(randomId);
        } catch (retryError) {
          continue;
        }
      }
      throw error;
    }
  }

  async getPokemonSpecies(identifier) {
    try {
      const response = await this.client.get(`/pokemon-species/${identifier.toString().toLowerCase()}`);
      return response.data;
    } catch (error) {
      throw error;
    }
  }

  transformPokemonData(pokemonData) {
    return {
      id: pokemonData.id,
      name: pokemonData.name,
      height: pokemonData.height,
      weight: pokemonData.weight,
      baseExperience: pokemonData.base_experience,
      sprites: {
        frontDefault: pokemonData.sprites.front_default,
        frontShiny: pokemonData.sprites.front_shiny,
        backDefault: pokemonData.sprites.back_default,
        backShiny: pokemonData.sprites.back_shiny
      },
      types: pokemonData.types.map(typeInfo => ({
        slot: typeInfo.slot,
        type: {
          name: typeInfo.type.name,
          url: typeInfo.type.url
        }
      })),
      abilities: pokemonData.abilities.map(abilityInfo => ({
        ability: {
          name: abilityInfo.ability.name,
          url: abilityInfo.ability.url
        },
        isHidden: abilityInfo.is_hidden,
        slot: abilityInfo.slot
      })),
      stats: pokemonData.stats.map(statInfo => ({
        baseStat: statInfo.base_stat,
        effort: statInfo.effort,
        stat: {
          name: statInfo.stat.name,
          url: statInfo.stat.url
        }
      })),
      species: {
        name: pokemonData.species.name,
        url: pokemonData.species.url
      }
    };
  }

  extractPokemonIdFromUrl(url) {
    const matches = url.match(/\/pokemon\/(\d+)\//);
    return matches ? parseInt(matches[1], 10) : null;
  }

  isValidPokemonIdentifier(identifier) {
    if (typeof identifier === 'number') {
      return identifier > 0 && identifier <= 1010;
    }
    
    if (typeof identifier === 'string') {
      return identifier.length > 0 && /^[a-zA-Z0-9-]+$/.test(identifier);
    }
    
    return false;
  }
}

module.exports = PokeApiService;
