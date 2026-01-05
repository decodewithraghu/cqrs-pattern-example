# Security Policy

## Supported Versions

Currently supported versions with security updates:

| Version | Supported          |
| ------- | ------------------ |
| 1.0.x   | :white_check_mark: |

## Reporting a Vulnerability

We take the security of this project seriously. If you discover a security vulnerability, please follow these steps:

### 1. Do Not Publicly Disclose

Please do not open a public issue or discuss the vulnerability in public forums.

### 2. Report Privately

Send an email to [security@yourproject.com](mailto:security@yourproject.com) with:

- Description of the vulnerability
- Steps to reproduce
- Potential impact
- Suggested fix (if any)

### 3. Response Timeline

- **Initial Response**: Within 48 hours
- **Status Update**: Within 7 days
- **Fix Timeline**: Depends on severity
  - Critical: Within 24-48 hours
  - High: Within 1 week
  - Medium: Within 2 weeks
  - Low: Next regular release

## Security Best Practices

When using this project:

### Environment Variables

- Never commit `.env` files to version control
- Use strong, unique database passwords
- Rotate credentials regularly
- Use different credentials for different environments

### Database Security

- Use SSL/TLS for database connections in production
- Follow principle of least privilege for database users
- Keep PostgreSQL updated
- Enable audit logging

### Application Security

- Keep Node.js and dependencies updated
- Run `npm audit` regularly
- Use environment-specific configurations
- Validate all user inputs
- Sanitize database queries (already implemented with parameterized queries)

### Production Deployment

- Use HTTPS only
- Implement rate limiting
- Add authentication/authorization
- Use a reverse proxy (nginx, Apache)
- Enable security headers
- Monitor for suspicious activity

## Known Security Considerations

### SQL Injection

This project uses parameterized queries throughout, which prevents SQL injection attacks.

### Environment Variables

Sensitive data like database credentials must be stored in `.env` files, which are excluded from version control.

### Dependency Security

Run `npm audit` to check for known vulnerabilities in dependencies:

```bash
npm audit
npm audit fix
```

## Updates and Patches

Security updates will be released as patch versions and announced in:
- GitHub Security Advisories
- CHANGELOG.md
- GitHub Releases

## Attribution

We appreciate responsible disclosure. Contributors who report valid security issues will be acknowledged in:
- CHANGELOG.md
- GitHub Security Advisories
- Project documentation (with permission)

Thank you for helping keep this project secure! 🔒
