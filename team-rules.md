# Team Coding Rules

## General

- No console.log left in committed code
- All functions must have a single responsibility
- No magic numbers or strings — use named constants
- Keep functions under 20 lines

## Error Handling

- All async operations must handle errors explicitly
- HTTP routes must return meaningful status codes (no blanket 500s)
- Error messages must describe what went wrong, not just that it did

## Input Validation

- All external input (req.body, req.params, req.query) must be validated
  before use
- Validate at the service layer, not the route layer
- email fields must be validated as proper email format

## API Design

- Route handlers must delegate all logic to the service layer
- POST responses must return the created resource with a 201 status
- DELETE responses must confirm deletion
- All responses must be JSON

## Naming

- Variables and functions: camelCase
- Classes: PascalCase
- Constants: UPPER_SNAKE_CASE
- Files: camelCase

## Testing

- Test file must mirror the source file it tests
- Each test must have a single assertion focus
- Test descriptions must read as plain English sentences
- No test should depend on the state left by another test
