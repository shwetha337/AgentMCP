<!-- Use this file to provide workspace-specific custom instructions to Copilot. For more details, visit https://code.visualstudio.com/docs/copilot/copilot-customization#_use-a-githubcopilotinstructionsmd-file -->

# Playwright Project Instructions

This workspace contains a Playwright end-to-end testing project.

## Project Overview

- **Type**: Playwright Test Automation
- **Language**: TypeScript
- **Test Framework**: @playwright/test

## How to Use This Project

### Installation
```bash
npm install
```

### Running Tests
```bash
npm test                  # Run all tests
npm run test:ui          # Interactive UI mode
npm run test:debug       # Debug mode
npm run test:headed      # Run with visible browser
```

### Adding New Tests
1. Create new test files in the `tests/` directory with `.spec.ts` extension
2. Use the Playwright Test API to write tests
3. Run tests to verify

### Configuration
- Edit `playwright.config.ts` to configure test behavior
- Adjust browser settings, timeouts, and reporters as needed

### Documentation
- [Playwright Documentation](https://playwright.dev)
- [Writing Tests](https://playwright.dev/docs/writing-tests)
