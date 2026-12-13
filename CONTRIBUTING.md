# Contributing to Xansql

Thank you for helping improve **Xansql**! This repository hosts documentation, official framework examples, release notes, and the public issue tracker.

## Ways to Contribute

1. **Report Bugs & Edge Cases**
   - Open an issue using the [Bug Report template](.github/ISSUE_TEMPLATE/bug_report.md) with your `xansql` version, database dialect, and minimal reproduction.
2. **Add or Update Framework Examples (`examples/`)**
   - Follow Xansql's official `./xansql/main/` CLI folder structure (`config.ts`, `index.ts`, `schemas/*.ts`).
   - Include a clear `README.md`, `package.json`, and `.env.example` (if database/API env vars are required).
   - Never commit `.env` files, `node_modules/`, `uploads/`, or `.sqlite` database artifacts.
3. **Suggest Features**
   - Use the [Feature Request template](.github/ISSUE_TEMPLATE/feature_request.md) and include sample TypeScript API usage.

## Pull Request Checklist

- Keep changes focused and well-documented.
- Verify example scripts run cleanly with `xansql` `^1.2.3`.
- Ensure no secrets or local database files are included in your diff.
