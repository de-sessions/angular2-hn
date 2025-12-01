# Angular Migration - Breaking Changes and Deprecated APIs

## Overview

This document identifies breaking changes between Angular 9 and later versions that will affect this project, along with deprecated APIs found in the codebase that need to be updated.

## RxJS Import Pattern Issues

### Current State

The project uses mixed RxJS import patterns. Some files use the modern pattern while others use the legacy deep import pattern that requires `rxjs-compat`.

### Files Requiring Updates

| File | Line | Current Import | Required Change |
|------|------|----------------|-----------------|
| `src/app/item-details/item-details.component.ts` | 4 | `import { Subscription } from 'rxjs/Subscription'` | `import { Subscription } from 'rxjs'` |
| `src/app/user/user.component.ts` | 4 | `import { Subscription } from 'rxjs/Subscription'` | `import { Subscription } from 'rxjs'` |
| `src/app/shared/services/hackernews-api.service.ts` | 2 | `import { Observable } from 'rxjs/Observable'` | `import { Observable } from 'rxjs'` |

### Files Already Using Modern Pattern

- `src/app/feeds/feed/feed.component.ts` - Uses `import { Observable } from 'rxjs'` and `import { Subscription } from 'rxjs'` (correct)

### Action Required

After fixing the imports above, the `rxjs-compat` package can be removed from `package.json`.

## Lazy Loading Configuration

### Current State

The project uses the modern dynamic import syntax for lazy loading in `src/app/app.routes.ts`:

```typescript
{path: 'item', loadChildren: () => import('./item-details/item-details.module').then(m => m.ItemDetailsModule)},
{path: 'user', loadChildren: () => import('./user/user.module').then(m => m.UserModule)}
```

### Assessment

This syntax is the recommended approach since Angular 8 and will continue to work in newer versions. No changes required for lazy loading.

## Service Worker Configuration

### Current State

The project uses `@angular/service-worker` configured in `src/app/app.module.ts`:

```typescript
ServiceWorkerModule.register('ngsw-worker.js', {
    enabled: environment.production,
}),
```

The Service Worker configuration in `ngsw-config.json` uses standard asset groups with `prefetch` and `lazy` install modes.

### Breaking Changes in Later Versions

1. **Angular 13+:** The `ngsw-config.json` schema may have additional options. Review the schema after each major update.

2. **Angular 15+:** Service Worker registration options have been expanded. The current configuration is minimal and should remain compatible.

### Action Required

No immediate changes required. After migration, review the Service Worker configuration for new optimization options.

## Polyfills Configuration

### Current State

The project's `src/polyfills.ts` is minimal, only importing:

```typescript
import 'zone.js/dist/zone';
```

### Breaking Changes

1. **Angular 11+:** The zone.js import path changed from `zone.js/dist/zone` to `zone.js`.

2. **Angular 12+:** Many polyfills were removed from the default configuration as browser support improved.

3. **Angular 15+:** The polyfills configuration moved to `angular.json` instead of a separate file.

### Action Required

- Update zone.js import path when migrating to Angular 11+
- Review polyfills configuration during Angular 15+ migration

## TypeScript Configuration Changes

### Current State (`tsconfig.json`)

```json
{
  "compilerOptions": {
    "module": "esnext",
    "target": "es2015",
    "lib": ["es2018", "dom"],
    "emitDecoratorMetadata": true,
    "experimentalDecorators": true
  }
}
```

### Breaking Changes

1. **Angular 10+:** Requires `"strict": true` or individual strict flags recommended.

2. **Angular 12+:** `emitDecoratorMetadata` is no longer required (Ivy doesn't use it).

3. **Angular 13+:** `target` should be updated to `es2020` or higher.

4. **Angular 15+:** TypeScript 4.8+ required with stricter type checking.

### Action Required

- Enable strict mode incrementally
- Update `target` and `lib` options as Angular version increases
- Remove `emitDecoratorMetadata` after confirming Ivy compatibility

## Angular.json Configuration Changes

### Current State

The project uses Angular CLI 9.x configuration format with options like:
- `extractCss: true`
- `aot: true` (explicit)

### Breaking Changes

1. **Angular 10+:** `extractCss` renamed to `extractStyles` (later removed entirely).

2. **Angular 12+:** AOT compilation is the default; explicit `aot: true` is unnecessary.

3. **Angular 13+:** Several build options were deprecated or renamed.

4. **Angular 15+:** New `browser-esbuild` builder available as alternative.

### Action Required

Run `ng update` for each version to automatically migrate `angular.json` options.

## Deprecated APIs Found in Codebase

### 1. Missing OnDestroy Implementation

**File:** `src/app/item-details/item-details.component.ts`
**Issue:** Component creates subscriptions but doesn't implement `OnDestroy` to unsubscribe.

```typescript
export class ItemDetailsComponent implements OnInit {
  sub: Subscription;
  // ... no ngOnDestroy to unsubscribe
}
```

**Same issue in:** `src/app/user/user.component.ts`, `src/app/feeds/feed/feed.component.ts`

**Recommendation:** Implement `OnDestroy` interface and unsubscribe from all subscriptions to prevent memory leaks.

### 2. SettingsService ngOnDestroy Issue

**File:** `src/app/shared/services/settings.service.ts`
**Issue:** Service implements `ngOnDestroy` but services don't have lifecycle hooks unless explicitly destroyed.

```typescript
@Injectable({
  providedIn: 'root'
})
export class SettingsService {
  ngOnDestroy() {
    this.unSubscribeToSystemPrefferedColorScheme();
  }
}
```

**Recommendation:** For root-provided services, `ngOnDestroy` is only called when the application is destroyed. Consider using `takeUntil` pattern or manual cleanup if needed earlier.

### 3. Global Google Analytics Declaration

**File:** `src/app/app.component.ts`
**Issue:** Uses `declare let ga: Function;` for Google Analytics.

**Recommendation:** Consider using `@types/google.analytics` or migrating to Google Analytics 4 with proper typing.

### 4. Deprecated Subscribe Signature

**Files:** Multiple components
**Issue:** Using deprecated subscribe signature with separate callbacks:

```typescript
.subscribe(
  items => this.items = items,
  error => this.errorMessage = '...',
  () => { /* complete */ }
)
```

**Recommendation:** Use observer object pattern:

```typescript
.subscribe({
  next: items => this.items = items,
  error: error => this.errorMessage = '...',
  complete: () => { /* complete */ }
})
```

## Build and Tooling Changes

### TSLint to ESLint Migration

**Current State:** Project uses TSLint with Codelyzer rules.

**Breaking Change:** TSLint support was removed in Angular 12. Must migrate to ESLint before or during Angular 12 update.

**Action Required:**
1. Install `@angular-eslint/schematics`
2. Run `ng add @angular-eslint/schematics`
3. Run `ng g @angular-eslint/schematics:convert-tslint-to-eslint`
4. Remove TSLint and Codelyzer dependencies

### Protractor Deprecation

**Current State:** Project uses Protractor for E2E testing.

**Breaking Change:** Protractor is deprecated and was removed from Angular CLI in Angular 15.

**Action Required:**
1. Choose replacement framework (Cypress, Playwright, or WebdriverIO)
2. Migrate E2E tests before Angular 15 update

## Summary of Required Changes by Phase

### Before Angular 10
- Fix RxJS import patterns
- Remove `rxjs-compat`

### Before Angular 12
- Migrate TSLint to ESLint
- Update TypeScript to 4.x

### Before Angular 13
- Update zone.js import path
- Review and update `angular.json` deprecated options

### Before Angular 15
- Migrate Protractor to modern E2E framework
- Update polyfills configuration

### Ongoing
- Implement proper subscription cleanup in components
- Update deprecated subscribe signatures
- Enable TypeScript strict mode incrementally
