const { gql } = require('graphql-tag');

const typeDefs = gql`
  type Pokemon {
    id: Int!
    name: String!
    height: Int!
    weight: Int!
    baseExperience: Int
    sprites: PokemonSprites!
    types: [PokemonType!]!
    abilities: [PokemonAbility!]!
    stats: [PokemonStat!]!
    species: PokemonSpecies!
  }

  type PokemonSprites {
    frontDefault: String
    frontShiny: String
    backDefault: String
    backShiny: String
  }

  type PokemonType {
    slot: Int!
    type: Type!
  }

  type Type {
    name: String!
    url: String!
  }

  type PokemonAbility {
    ability: Ability!
    isHidden: Boolean!
    slot: Int!
  }

  type Ability {
    name: String!
    url: String!
  }

  type PokemonStat {
    baseStat: Int!
    effort: Int!
    stat: Stat!
  }

  type Stat {
    name: String!
    url: String!
  }

  type PokemonSpecies {
    name: String!
    url: String!
  }

  type Collection {
    id: String!
    userId: String!
    pokemon: [CollectionPokemon!]!
    createdAt: String!
    updatedAt: String!
  }

  type CollectionPokemon {
    pokemonId: Int!
    pokemonName: String!
    addedAt: String!
    nickname: String
    pokemon: Pokemon
  }

  type PokemonSearchResult {
    count: Int!
    results: [PokemonListItem!]!
  }

  type PokemonListItem {
    name: String!
    url: String!
  }

  input AddPokemonToCollectionInput {
    pokemonId: Int!
    nickname: String
  }

  input RemovePokemonFromCollectionInput {
    pokemonId: Int!
  }

  input SearchPokemonInput {
    query: String
    limit: Int = 20
    offset: Int = 0
  }

  type Query {
    pokemon(id: Int, name: String): Pokemon
    searchPokemon(input: SearchPokemonInput!): PokemonSearchResult!
    randomPokemon: Pokemon!
    
    myCollection(userId: String!): Collection
    collectionPokemon(userId: String!, pokemonId: Int!): CollectionPokemon
  }

  type Mutation {
    addPokemonToCollection(userId: String!, input: AddPokemonToCollectionInput!): CollectionPokemon!
    removePokemonFromCollection(userId: String!, input: RemovePokemonFromCollectionInput!): Boolean!
    updatePokemonNickname(userId: String!, pokemonId: Int!, nickname: String): CollectionPokemon!
    clearCollection(userId: String!): Boolean!
  }
`;

module.exports = typeDefs;
