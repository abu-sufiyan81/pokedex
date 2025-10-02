# Pokédex GraphQL API

A comprehensive GraphQL API for managing Pokémon collections using the public PokeAPI. Built with Node.js, Apollo Server, and following GraphQL best practices.

## 🚀 Features

- **Pokémon Search & Discovery**: Search and view Pokémon using the public PokeAPI
- **Collection Management**: Add/remove Pokémon to your personal collection
- **Nickname Support**: Assign custom nicknames to Pokémon in your collection
- **Random Pokémon**: Get a random Pokémon for discovery
- **Real-time Data**: Always up-to-date Pokémon information from PokeAPI
- **Error Handling**: Comprehensive error handling with meaningful messages
- **Type Safety**: Full GraphQL schema with strong typing

## 📋 Prerequisites

- Node.js 16.0.0 or higher
- npm or yarn package manager

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd pokedex-graphql-api
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` file with your configuration:
   ```env
   PORT=4000
   NODE_ENV=development
   POKEAPI_BASE_URL=https://pokeapi.co/api/v2
   GRAPHQL_INTROSPECTION=true
   GRAPHQL_PLAYGROUND=true
   ```

4. **Start the server**
   ```bash
   # Development mode with auto-restart
   npm run dev
   
   # Production mode
   npm start
   ```

## 🎮 Usage

Once the server is running, you can access:

- **GraphQL Playground**: http://localhost:4000/graphql
- **Health Check**: http://localhost:4000/health
- **API Info**: http://localhost:4000/

## 📊 GraphQL Schema

### Queries

#### Get Pokémon by ID or Name
```graphql
query GetPokemon {
  pokemon(id: 1) {
    id
    name
    height
    weight
    sprites {
      frontDefault
      frontShiny
    }
    types {
      type {
        name
      }
    }
    abilities {
      ability {
        name
      }
      isHidden
    }
    stats {
      baseStat
      stat {
        name
      }
    }
  }
}
```

#### Search Pokémon
```graphql
query SearchPokemon {
  searchPokemon(input: { query: "pika", limit: 10, offset: 0 }) {
    count
    results {
      name
      url
    }
  }
}
```

#### Get Random Pokémon
```graphql
query GetRandomPokemon {
  randomPokemon {
    id
    name
    sprites {
      frontDefault
    }
  }
}
```

#### Get User's Collection
```graphql
query GetMyCollection {
  myCollection(userId: "user123") {
    id
    userId
    pokemon {
      pokemonId
      pokemonName
      nickname
      addedAt
      pokemon {
        id
        name
        sprites {
          frontDefault
        }
      }
    }
  }
}
```

### Mutations

#### Add Pokémon to Collection
```graphql
mutation AddToCollection {
  addPokemonToCollection(
    userId: "user123"
    input: { pokemonId: 25, nickname: "Sparky" }
  ) {
    pokemonId
    pokemonName
    nickname
    addedAt
  }
}
```

#### Remove Pokémon from Collection
```graphql
mutation RemoveFromCollection {
  removePokemonFromCollection(
    userId: "user123"
    input: { pokemonId: 25 }
  )
}
```

#### Update Pokémon Nickname
```graphql
mutation UpdateNickname {
  updatePokemonNickname(
    userId: "user123"
    pokemonId: 25
    nickname: "Thunder"
  ) {
    pokemonId
    pokemonName
    nickname
  }
}
```

#### Clear Collection
```graphql
mutation ClearCollection {
  clearCollection(userId: "user123")
}
```

## 🏗️ Project Structure

```
src/
├── config/           # Configuration and environment setup
│   └── index.js
├── resolvers/        # GraphQL resolvers
│   └── index.js
├── schema/          # GraphQL schema definitions
│   └── typeDefs.js
├── services/        # Business logic and external API integration
│   ├── pokeApiService.js
│   └── collectionService.js
└── index.js         # Main server file
```

## 🔧 Configuration

The API uses environment variables for configuration:

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `4000` |
| `NODE_ENV` | Environment mode | `development` |
| `POKEAPI_BASE_URL` | PokeAPI base URL | `https://pokeapi.co/api/v2` |
| `GRAPHQL_INTROSPECTION` | Enable GraphQL introspection | `true` |
| `GRAPHQL_PLAYGROUND` | Enable GraphQL Playground | `true` |

## 🛡️ Error Handling

The API provides comprehensive error handling with specific error codes:

- `POKEMON_NOT_FOUND`: Pokémon doesn't exist
- `POKEMON_ALREADY_IN_COLLECTION`: Pokémon already added to collection
- `POKEMON_NOT_IN_COLLECTION`: Pokémon not found in user's collection
- `INVALID_USER_ID`: Invalid user identifier
- `INVALID_POKEMON_ID`: Invalid Pokémon identifier
- `EXTERNAL_API_ERROR`: PokeAPI service error
- `EXTERNAL_API_TIMEOUT`: PokeAPI timeout

## 🚀 Production Deployment

For production deployment:

1. Set `NODE_ENV=production`
2. Configure appropriate CORS origins
3. Set up proper logging
4. Use a process manager like PM2
5. Consider using a real database instead of in-memory storage

## 🧪 Testing

```bash
# Run tests
npm test

# Run linting
npm run lint

# Fix linting issues
npm run lint:fix
```

## 📝 API Examples

### Complete Collection Management Workflow

```graphql
# 1. Search for a Pokémon
query SearchPikachu {
  searchPokemon(input: { query: "pikachu" }) {
    results {
      name
    }
  }
}

# 2. Get detailed Pokémon information
query GetPikachu {
  pokemon(name: "pikachu") {
    id
    name
    types {
      type { name }
    }
  }
}

# 3. Add to collection
mutation AddPikachu {
  addPokemonToCollection(
    userId: "trainer123"
    input: { pokemonId: 25, nickname: "Sparky" }
  ) {
    pokemonName
    nickname
    addedAt
  }
}

# 4. View collection
query ViewCollection {
  myCollection(userId: "trainer123") {
    pokemon {
      pokemonName
      nickname
      pokemon {
        sprites {
          frontDefault
        }
      }
    }
  }
}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Run linting and tests
6. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- [PokeAPI](https://pokeapi.co/) for providing the Pokémon data
- [Apollo Server](https://www.apollographql.com/docs/apollo-server/) for the GraphQL server
- The Pokémon Company for creating the amazing Pokémon universe
