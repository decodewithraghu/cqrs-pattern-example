# Contributing to CQRS Pattern Example

Thank you for your interest in contributing! This document provides guidelines for contributing to this project.

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Focus on what is best for the community
- Show empathy towards other community members

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check existing issues to avoid duplicates. When creating a bug report, include:

- **Clear title and description**
- **Steps to reproduce** the problem
- **Expected behavior**
- **Actual behavior**
- **Environment details** (OS, Node.js version, PostgreSQL version)
- **Error messages** or logs if applicable

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, include:

- **Clear title and description**
- **Use case** - why this enhancement would be useful
- **Possible implementation** approach
- **Examples** from other projects if applicable

### Pull Requests

1. **Fork the repository** and create your branch from `main`
2. **Follow the existing code style**
3. **Add tests** if applicable
4. **Update documentation** if needed
5. **Write clear commit messages**
6. **Open a pull request** with a clear description

## Development Setup

```bash
# Clone your fork
git clone https://github.com/yourusername/cqrs-pattern-example.git
cd cqrs-pattern-example

# Install dependencies
npm install

# Setup environment
cp .env.example .env
# Edit .env with your PostgreSQL credentials

# Initialize database
npm run init-db

# Run the application
npm start
```

## Coding Guidelines

### JavaScript Style

- Use **ES6+** features
- Follow **camelCase** for variables and functions
- Follow **PascalCase** for classes
- Use **meaningful names** for variables and functions
- Add **JSDoc comments** for functions and classes

### Architecture Principles

- Follow **SOLID principles**
- Maintain **Clean Architecture** layers
- Use **dependency injection**
- Keep **single responsibility** for each class
- Write **immutable commands**

### File Organization

```
src/
├── application/
│   ├── commands/        # Command DTOs only
│   ├── handlers/        # Business logic
│   └── queries/         # Read operations
├── domain/
│   └── repositories/    # Interfaces
└── infrastructure/      # Implementations
```

### Commit Messages

Use clear and descriptive commit messages:

```
feat: Add soft delete functionality
fix: Correct query parameter validation
docs: Update setup guide with troubleshooting
refactor: Extract validation logic to separate class
test: Add unit tests for CreateTaskHandler
```

Prefixes:
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `refactor:` - Code refactoring
- `test:` - Adding or updating tests
- `chore:` - Maintenance tasks

## Testing

Before submitting a pull request:

1. **Test your changes** thoroughly
2. **Run existing tests** if available
3. **Test database operations** with `npm run init-db`
4. **Verify the demo** runs with `npm start`

## Documentation

When adding new features:

- Update relevant documentation in `docs/`
- Add code examples if applicable
- Update README.md if needed
- Include JSDoc comments in code

## Questions?

Feel free to:
- Open an issue for questions
- Start a discussion in GitHub Discussions
- Check existing documentation in `docs/`

Thank you for contributing! 🎉
