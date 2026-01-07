# MicroWeb - NestJS Microservices Project

A microservices architecture project built with NestJS and Yarn Workspaces.

## Project Structure

```
microWeb/
├── apps/
│   ├── api-server/       # API Gateway (Port 3000)
│   └── shop-server/      # Shop Microservice (TCP Port 3001)
├── package.json          # Root workspace configuration
└── README.md
```

## Services

### API Server (Gateway)
- **Port**: 3000
- **Type**: HTTP REST API
- **Role**: Acts as an API gateway, communicates with other microservices

### Shop Server (Microservice)
- **Port**: 3001 (TCP)
- **Type**: TCP Microservice
- **Role**: Handles shop-related operations (products, orders, etc.)

## Getting Started

### Installation

```bash
# Install all dependencies
yarn install
```

### Running the Services

```bash
# Run API Server only
yarn api-server

# Run Shop Server only
yarn shop-server

# Run all services concurrently
yarn start:all
```

### Building the Services

```bash
# Build all services
yarn build
```

## API Endpoints

### API Server (http://localhost:3000)

- `GET /` - Health check for API server
- `GET /products` - Get all products from shop service
- `GET /shop/health` - Check shop service health

## Microservices Communication

The services communicate using TCP transport:
- **API Server** acts as a client and sends requests to the Shop Server
- **Shop Server** listens on TCP port 3001 and handles message patterns

## Technology Stack

- **NestJS** - Progressive Node.js framework
- **TypeScript** - Type-safe JavaScript
- **Yarn Workspaces** - Monorepo management
- **TCP Transport** - Inter-service communication

## Development

Each service can be developed independently:

```bash
cd apps/api-server
yarn start:dev
```

```bash
cd apps/shop-server
yarn start:dev
```

## Adding New Services

1. Create a new directory under `apps/`
2. Add the service name to the root `package.json` workspaces
3. Configure the service with NestJS
4. Register the service in other services that need to communicate with it
# micro_web_test
