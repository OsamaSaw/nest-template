# NestJS Template

A comprehensive NestJS template with TypeORM, PostgreSQL, JWT authentication, and essential boilerplate code. This template is designed to be a solid foundation for building scalable backend applications.

## Features

✨ **Core Features:**
- **NestJS** - Progressive Node.js framework
- **TypeORM** - Database ORM with PostgreSQL support
- **JWT Authentication** - Complete auth setup with guards and decorators
- **Environment Configuration** - Centralized config management
- **Database Migrations** - TypeORM migration support
- **Input Validation** - Global validation pipes
- **Base Entity** - Common fields (id, created_at, updated_at, deleted_at)
- **Public Decorator** - Bypass authentication for public endpoints
- **Common Enums** - Reusable enum definitions
- **Structured Folders** - Organized codebase architecture

## Project Structure

```
src/
├── auth/                    # JWT authentication module
│   ├── auth.module.ts
│   ├── jwt.strategy.ts
│   └── jwt-auth.guard.ts
├── common/                  # Shared utilities
│   ├── decorators/
│   │   └── public.decorator.ts
│   ├── entities/
│   │   └── base.entity.ts
│   ├── enums/
│   │   └── enums.ts
│   ├── guards/
│   ├── interceptors/
│   ├── filters/
│   └── dto/
├── entities/                # Database entities
│   └── user.entity.ts      # Example user entity
├── migrations/              # Database migrations
├── app.module.ts           # Root application module
├── main.ts                 # Application entry point
└── data-source.ts          # TypeORM data source configuration
```

## Quick Start

### 1. Clone and Setup

```bash
# Copy this template to your new project
cp -r nest-template your-project-name
cd your-project-name

# Install dependencies
npm install
```

### 2. Environment Configuration

```bash
# Copy environment template
cp .env.example .env

# Edit .env with your database credentials
```

**Important Environment Variables:**
```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password
DB_NAME=your_database_name

# JWT
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRY=1h
```

### 3. Database Setup

```bash
# Create your PostgreSQL database first, then run:

# Generate initial migration
npm run migration:generate

# Run migrations
npm run migration:run
```

### 4. Development

```bash
# Start in development mode
npm run start:dev

# The API will be available at:
# http://localhost:3000/api/v1
```

## Usage Examples

### Creating Protected Routes

```typescript
import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('protected')
export class ProtectedController {
  @Get()
  // This route requires JWT authentication
  getProtectedData() {
    return { message: 'This is protected data' };
  }
}
```

### Creating Public Routes

```typescript
import { Controller, Get } from '@nestjs/common';
import { Public } from '../common/decorators/public.decorator';

@Controller('public')
export class PublicController {
  @Get()
  @Public() // This bypasses JWT authentication
  getPublicData() {
    return { message: 'This is public data' };
  }
}
```

### Creating Entities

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

## Database Migrations

```bash
# Create a new migration
npm run migration:create

# Generate migration from entity changes
npm run migration:generate

# Run pending migrations
npm run migration:run

# Revert last migration
npm run migration:revert
```

## Available Scripts

```bash
# Development
npm run start:dev          # Start with hot reload
npm run start:debug        # Start in debug mode

# Production
npm run build              # Build the application
npm run start:prod         # Start production build

# Database
npm run migration:generate # Generate migration from entities
npm run migration:run      # Run migrations
npm run migration:revert   # Revert migrations
npm run migration:create   # Create empty migration

# Testing
npm run test               # Unit tests
npm run test:e2e           # End-to-end tests
npm run test:cov           # Test coverage

# Code Quality
npm run lint               # ESLint
npm run format             # Prettier formatting
```

## Customization Guide

### 1. Update Database Configuration
- Modify `src/data-source.ts` and `src/app.module.ts` for different database settings
- Update `.env` file with your database credentials

### 2. JWT Configuration
- Update JWT settings in `src/auth/auth.module.ts`
- Modify JWT strategy in `src/auth/jwt.strategy.ts`
- Change secret and expiry in `.env`

### 3. Add New Modules
```bash
nest generate module users
nest generate controller users
nest generate service users
```

### 4. Custom Decorators and Guards
- Add custom decorators in `src/common/decorators/`
- Add custom guards in `src/common/guards/`
- Add interceptors in `src/common/interceptors/`

## Production Checklist

- [ ] Change JWT_SECRET to a secure random string
- [ ] Set NODE_ENV=production
- [ ] Configure database for production
- [ ] Enable HTTPS
- [ ] Set up proper logging
- [ ] Configure CORS appropriately
- [ ] Set up health checks
- [ ] Configure rate limiting
- [ ] Set up monitoring and alerting

## Contributing

This template is designed to be a starting point. Feel free to:
- Add new features
- Modify existing configurations  
- Remove unused components
- Adapt to your specific needs

## Support

For NestJS specific questions, refer to the [official documentation](https://docs.nestjs.com/).

## License

This template is [MIT licensed](LICENSE).
## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
