# API Package Architecture

This package follows a scalable, modern architecture with clear separation of concerns.

## Structure

```
src/
├── routers/          # tRPC route handlers (thin layer)
│   ├── index.ts      # Main router aggregation
│   └── *.router.ts   # Domain-specific routers
├── services/         # Business logic layer
│   └── *.service.ts  # Domain-specific services
├── schemas/          # Zod validation schemas
│   └── *.schema.ts   # Input/output validation
├── middleware/        # tRPC middleware
│   └── *.middleware.ts
├── utils/            # Shared utilities
│   ├── errors.ts     # Error handling utilities
│   └── db.ts         # Database helpers
├── context.ts        # tRPC context
└── index.ts          # tRPC initialization
```

## Architecture Principles

### 1. **Separation of Concerns**

- **Routers**: Thin layer that handles HTTP/tRPC concerns (validation, auth)
- **Services**: Business logic and data access
- **Schemas**: Input validation and type safety

### 2. **Error Handling**

- Centralized error creation via `createError` utility
- Consistent error responses with proper HTTP status codes
- Type-safe error handling

### 3. **Type Safety**

- Full TypeScript support
- Zod schemas for runtime validation
- Inferred types from database schemas

### 4. **Scalability**

- Easy to add new domains (just create new router + service + schema)
- Reusable utilities and middleware
- Consistent patterns across all routes

## Adding a New Domain

1. **Create Schema** (`schemas/domain.schema.ts`):

```typescript
export const createDomainSchema = z.object({ ... });
```

2. **Create Service** (`services/domain.service.ts`):

```typescript
export class DomainService {
  async create(input, userId) { ... }
}
```

3. **Create Router** (`routers/domain.router.ts`):

```typescript
export const domainRouter = router({
  create: protectedProcedure
    .input(createDomainSchema)
    .mutation(({ ctx, input }) => domainService.create(input, ctx.userId)),
});
```

4. **Add to Main Router** (`routers/index.ts`):

```typescript
export const appRouter = router({
  domain: domainRouter,
});
```

## Best Practices

- Keep routers thin - delegate to services
- Use services for all business logic
- Validate inputs with Zod schemas
- Use proper error types (NOT_FOUND, FORBIDDEN, etc.)
- Add pagination for list endpoints
- Document complex logic with comments
