# Architecture Rules

## Layered Architecture

This service follows a strict 3-layer architecture. Each layer may only import
from the layer directly below it. Skipping layers is a violation.

```
routes/      → HTTP only. Parses req, calls service, sends res.
services/    → Business logic only. Calls repository. No HTTP knowledge.
repositories/→ Data access only. No business logic. No HTTP knowledge.
models/      → Plain data structures. No imports from other layers.
```

## Import Rules

| Layer        | May import from         | Must NOT import from         |
|--------------|-------------------------|------------------------------|
| routes       | services                | repositories, models         |
| services     | repositories, models    | routes                       |
| repositories | models                  | routes, services             |
| models       | (nothing)               | routes, services, repositories |

## Naming Conventions

- Route files: `<entity>Routes.js`
- Service files: `<entity>Service.js`
- Repository files: `<entity>Repository.js`
- Model files: `<entity>.js` (singular, PascalCase class inside)

## Business Logic Placement

- Input validation belongs in the **service layer**
- All database operations belong in the **repository layer**
- Routes must contain no business logic and no direct data access

## Test Coverage

- Every public method in every layer must have at least one test
- Every error path must have a corresponding test
- Tests must not cross layer boundaries (service tests mock the repository)
