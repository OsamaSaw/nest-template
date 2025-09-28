# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview

This is a comprehensive NestJS template designed as a solid foundation for building scalable backend applications. It includes TypeORM with PostgreSQL, JWT authentication, database migrations, and essential boilerplate code following NestJS best practices.

**Key Technologies:**
- **Framework:** NestJS (Node.js progressive framework)
- **Platform:** Fastify (high-performance web framework) vs Express
- **Database:** PostgreSQL with TypeORM ORM
- **Authentication:** JWT with custom guards (no Passport dependency)
- **Validation:** class-validator and class-transformer
- **Testing:** Jest for unit and e2e testing
- **Security:** bcryptjs for password hashing, throttling for rate limiting
- **Configuration:** @nestjs/config for environment management
- **Logging:** Winston with structured logging
- **File Upload:** Fastify multipart support
- **Build Tool:** TypeScript compiler (production-ready setup)

## Development Commands

### Core Development
```bash
# Start development server with hot reload
npm run start:dev

# Start in debug mode (for debugging with IDE)
npm run start:debug

# Build for production
npm run build

# Start production build
npm run start:prod

# Run linting with auto-fix
npm run lint

# Format code with Prettier
npm run format
```

### Database Commands
```bash
# Generate migration from entity changes
npm run typeorm:generate-migration

# Run pending migrations
npm run typeorm:run-migration

# Revert last migration
npm run typeorm:revert-migration

# Direct TypeORM CLI access
npm run typeorm -- --help
```

### Testing Commands
```bash
# Run unit tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage report
npm run test:cov

# Run e2e tests
npm run test:e2e

# Debug tests
npm run test:debug
```

## Architecture Overview

### Directory Structure
```
src/
├── auth/                    # JWT authentication module
│   ├── auth.module.ts      # Auth module configuration
│   ├── jwt.strategy.ts     # Passport JWT strategy
│   └── jwt-auth.guard.ts   # JWT authentication guard
├── common/                 # Shared utilities and base classes
│   ├── decorators/         # Custom decorators
│   │   └── public.decorator.ts  # @Public() decorator
│   ├── entities/           # Base entities
│   │   └── base.entity.ts  # Base entity with common fields
│   ├── enums/              # Shared enumerations
│   │   └── enums.ts        # Common enum definitions
│   ├── guards/             # Custom guards
│   ├── interceptors/       # Custom interceptors
│   ├── filters/            # Exception filters
│   └── dto/                # Data Transfer Objects
├── entities/               # Database entities
│   └── user.entity.ts      # Example user entity
├── migrations/             # TypeORM database migrations
├── app.module.ts           # Root application module
├── main.ts                 # Application entry point
└── data-source.ts          # TypeORM data source configuration
```

### Architecture Patterns

**1. Module-Based Architecture:**
- Each feature organized into modules with controllers, services, and entities
- Global modules (ConfigModule) imported once and available everywhere
- Authentication configured as a global guard

**2. JWT Authentication System:**
- Custom JWT guard implementation (not dependent on Passport)
- Global JWT guard applied to all routes by default using Reflector
- `@Public()` decorator to bypass authentication for specific endpoints
- Environment-based JWT secret and expiry configuration
- Token validation using jose/jsonwebtoken libraries

**3. Database Layer with TypeORM:**
- PostgreSQL with TypeORM for type-safe database operations
- Migration-based schema management (synchronize disabled for production safety)
- Base entity with common fields (id, created_at, updated_at, deleted_at)
- UUID primary keys with soft delete support

**4. Validation and Transformation:**
- Global ValidationPipe with class-validator decorators
- Automatic transformation and whitelist validation
- DTO-based request/response validation

**5. Environment Configuration:**
- Centralized configuration using @nestjs/config
- Type-safe environment variable access via ConfigService
- Separate configurations for development/production

**6. Production-Grade Features:**
- Global exception filtering for consistent error responses
- Rate limiting with @nestjs/throttler for API protection
- Structured logging with Winston for production monitoring
- Fastify multipart support for efficient file uploads
- Global guards and filters applied at application level

## Development Guidelines

### Creating New Modules
```bash
# Generate complete module structure
nest generate module users
nest generate controller users
nest generate service users
```

### Entity Development
- All entities should extend `BaseEntity` for common fields
- Use descriptive table names with `@Entity('table_name')`
- Implement proper TypeORM relationships
- Use appropriate column types and constraints

### Authentication Patterns
- Routes are protected by default via global JWT guard
- Use `@Public()` decorator for public endpoints (login, register, health checks)
- Extract user from JWT payload in controllers using custom decorators
- Implement proper password hashing with bcryptjs

### API Design
- Follow RESTful conventions for endpoints
- Use proper HTTP status codes
- Implement consistent error handling
- Use DTOs for request validation and response formatting

### Database Migrations
- Always use migrations instead of synchronization
- Generate migrations after entity changes
- Review generated migrations before running
- Test migrations on copy of production data

## Environment Setup

### Required Environment Variables
```bash
# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_secure_password
DB_NAME=your_database_name

# JWT Configuration  
JWT_SECRET=your-super-secret-jwt-key-min-32-chars
JWT_EXPIRY=1h

# Application Configuration
PORT=3000
NODE_ENV=development
API_PREFIX=api/v1
```

### Database Setup
1. Install and setup PostgreSQL
2. Create database: `createdb your_database_name`
3. Copy `.env.example` to `.env` and configure variables
4. Run migrations: `npm run migration:run`

## Common Development Tasks

### Adding Authentication to Routes
```typescript
// Protected route (default behavior)
@Controller('users')
export class UsersController {
  @Get('profile')
  getProfile() {
    return 'This requires authentication';
  }
}

// Public route
@Controller('auth')
export class AuthController {
  @Public()
  @Post('login')
  login() {
    return 'This is public';
  }
}
```

### Creating Database Entities
```typescript
import { Entity, Column } from 'typeorm';
import { BaseEntity } from '../common/entities/base.entity';

@Entity('products')
export class Product extends BaseEntity {
  @Column()
  name: string;
  
  @Column('decimal', { precision: 10, scale: 2 })
  price: number;
  
  @Column({ default: true })
  is_active: boolean;
}
```

### Database Migrations Workflow
```bash
# 1. Modify entities
# 2. Generate migration
npm run migration:generate

# 3. Review generated migration file
# 4. Run migration
npm run migration:run

# If issues, revert and fix
npm run migration:revert
```

## Testing Strategy

### Unit Testing
- Test services with mocked dependencies
- Test controllers with mocked services
- Use Jest's built-in mocking capabilities
- Aim for high coverage on business logic

### E2E Testing
- Test complete API endpoints
- Use test database for E2E tests
- Test authentication flows
- Validate request/response cycles

## Production Considerations

### Security Checklist
- Change JWT_SECRET to cryptographically secure random string
- Set NODE_ENV=production
- Configure database connection pooling
- Enable HTTPS in production
- Implement rate limiting
- Set up proper CORS configuration
- Configure security headers

### Performance Optimization
- Enable database query logging in development only
- Implement database indexing for frequent queries
- Use connection pooling for database
- Consider caching strategies for read-heavy operations

### Monitoring and Logging
- Implement structured logging
- Set up health check endpoints
- Monitor database performance
- Track API response times
- Set up error alerting

## Key Features

**Built-in Authentication:** Complete JWT setup with guards, strategies, and decorators ready to use.

**Database Ready:** TypeORM configured with migrations, base entities, and PostgreSQL integration.

**Validation Layer:** Global validation pipes with class-validator for automatic request validation.

**Modular Structure:** Well-organized folder structure following NestJS conventions and best practices.

**Development Tools:** Complete testing setup, linting, formatting, and debugging configuration.

**Production Ready:** Environment configuration, security considerations, and deployment-ready structure.