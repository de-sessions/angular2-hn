# Angular Migration - Dependency Audit

## Project Information

- **Project Name:** angular-hnpwa
- **Current Angular Version:** 9.0.1
- **Pre-Migration Commit Hash:** f6cc578d66c6fa7997f6ef46c7ed4488a85002d8
- **Migration Branch:** feature/angular-migration
- **Audit Date:** 2025-12-01

## Environment

- **Node.js Version:** v20.18.0
- **npm Version:** 10.8.3
- **Note:** The project requires `NODE_OPTIONS="--openssl-legacy-provider"` flag to run with Node.js 20+ due to OpenSSL compatibility changes.

## Angular Dependencies (Production)

| Package | Current Version | Status | Notes |
|---------|----------------|--------|-------|
| @angular/animations | ~9.0.1 | Outdated | Core Angular package, needs update |
| @angular/common | ~9.0.1 | Outdated | Core Angular package, needs update |
| @angular/compiler | ~9.0.1 | Outdated | Core Angular package, needs update |
| @angular/core | ~9.0.1 | Outdated | Core Angular package, needs update |
| @angular/forms | ~9.0.1 | Outdated | Core Angular package, needs update |
| @angular/platform-browser | ~9.0.1 | Outdated | Core Angular package, needs update |
| @angular/platform-browser-dynamic | ~9.0.1 | Outdated | Core Angular package, needs update |
| @angular/router | ~9.0.1 | Outdated | Core Angular package, needs update |
| @angular/service-worker | ~9.0.1 | Outdated | PWA support, needs update |

## Third-Party Dependencies (Production)

| Package | Current Version | Status | Notes |
|---------|----------------|--------|-------|
| rxjs | ~6.5.4 | Outdated | RxJS 7.x is current; migration required |
| rxjs-compat | ^6.5.2 | Deprecated | Compatibility layer for RxJS 5.x patterns; should be removed |
| tslib | ^1.10.0 | Outdated | TypeScript helper library; v2.x is current |
| zone.js | ~0.10.2 | Outdated | Angular change detection; needs update with Angular |
| node-fetch | ^2.6.0 | Outdated | Server-side fetch; v3.x is current (ESM only) |
| unfetch | ^4.1.0 | Current | Minimal fetch polyfill; appears maintained |

## Development Dependencies

| Package | Current Version | Status | Notes |
|---------|----------------|--------|-------|
| @angular-devkit/build-angular | ~0.900.2 | Outdated | Build tooling, must match Angular version |
| @angular/cli | ~9.0.2 | Outdated | CLI tooling, must match Angular version |
| @angular/compiler-cli | ~9.0.1 | Outdated | AOT compiler, must match Angular version |
| @angular/language-service | ~9.0.1 | Outdated | IDE support, must match Angular version |
| @types/jasmine | ~3.3.8 | Outdated | Type definitions for testing |
| @types/jasminewd2 | ~2.0.3 | Outdated | Type definitions for Protractor |
| @types/node | ^12.11.1 | Outdated | Node.js type definitions |
| codelyzer | ^5.1.2 | Deprecated | Angular-specific TSLint rules; replaced by ESLint |
| jasmine-core | ~3.4.0 | Outdated | Testing framework |
| jasmine-spec-reporter | ~4.2.1 | Outdated | Test reporter |
| karma | ~4.1.0 | Outdated | Test runner |
| karma-chrome-launcher | ~2.2.0 | Outdated | Chrome launcher for Karma |
| karma-coverage-istanbul-reporter | ~2.0.1 | Outdated | Coverage reporter |
| karma-jasmine | ~2.0.1 | Outdated | Jasmine adapter for Karma |
| karma-jasmine-html-reporter | ^1.4.0 | Outdated | HTML reporter |
| protractor | ~5.4.0 | Deprecated | E2E testing; Angular recommends Cypress or Playwright |
| ts-node | ~7.0.0 | Outdated | TypeScript execution |
| tslint | ~5.15.0 | Deprecated | Linting; replaced by ESLint |
| typescript | ~3.7.5 | Outdated | TypeScript compiler; Angular 15+ requires TS 4.8+ |

## Compatibility Issues Identified

### Critical Issues

1. **rxjs-compat dependency:** The project includes `rxjs-compat` which is a compatibility layer for RxJS 5.x import patterns. This should be removed after updating RxJS imports to the modern pattern.

2. **TSLint deprecation:** TSLint has been deprecated since 2019. The project uses `tslint` and `codelyzer` which should be migrated to ESLint with `@angular-eslint`.

3. **Protractor deprecation:** Protractor is deprecated and no longer maintained. E2E tests should be migrated to Cypress, Playwright, or another modern testing framework.

4. **TypeScript version:** Angular 15+ requires TypeScript 4.8+, Angular 16+ requires TypeScript 4.9+, and Angular 17+ requires TypeScript 5.2+. The current TypeScript 3.7.5 is significantly outdated.

### Moderate Issues

1. **node-fetch version:** If upgrading to v3.x, note that it's ESM-only. May need to stay on v2.x or switch to native fetch (available in Node.js 18+).

2. **tslib version:** Should be updated to v2.x when updating TypeScript.

3. **zone.js version:** Must be updated in sync with Angular version.

### Low Priority Issues

1. **Testing dependencies:** All Karma and Jasmine packages are outdated but functional. Can be updated incrementally.

2. **Type definitions:** @types packages should be updated to match the installed package versions.

## Recommendations for Phase 2

1. Update Angular packages incrementally (9 -> 10 -> 11 -> 12 -> etc.) using `ng update`
2. Remove `rxjs-compat` after fixing RxJS import patterns
3. Migrate from TSLint to ESLint before Angular 12 (TSLint support removed)
4. Plan Protractor migration to modern E2E framework
5. Update TypeScript version in sync with Angular requirements
