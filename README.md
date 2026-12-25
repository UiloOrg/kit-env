<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://uiloorg.github.io/kit/brand/uilo-kit-lockup-dark.svg" />
    <img src="https://uiloorg.github.io/kit/brand/uilo-kit-lockup.svg" alt="Uilo Kit" width="168" />
  </picture>
</p>

# Environment @uilo/kit-env

English | [简体中文](https://github.com/UiloOrg/kit-env/blob/main/README.zh-CN.md)

Browser and container detection: mobile, iOS / Android, WeChat, Electron, standalone (PWA) and query params.

- Category: Functions
- Repository: [UiloOrg/kit-env](https://github.com/UiloOrg/kit-env)
- Documentation: [uiloorg.github.io/kit/components/kit-env](https://uiloorg.github.io/kit/components/kit-env)

## Install

```bash
pnpm add @uilo/kit-env
```

## Usage

```ts
import { getEnvInfo, isMobile, isWeChat, getQueryParam } from '@uilo/kit-env';

if (isMobile() && isWeChat()) {
  // mobile inside WeChat
}
const env = getQueryParam('__env');
```

- `parseEnvInfo(ua, options)` is a pure function, easy to test outside a browser.
- Coarse pointer (`pointer: coarse`) participates in mobile detection to avoid UA-only misclassification of tablets.
- No business domains or deployment stages are baked in; callers pass stage identifiers or read query params.

## API

### Functions

#### `parseEnvInfo`

```ts
parseEnvInfo(userAgent: string, options?: ParseEnvOptions): EnvInfo
```

| Parameter   | Type              | Default | Description |
| ----------- | ----------------- | ------- | ----------- |
| `userAgent` | `string`          | —       | —           |
| `options?`  | `ParseEnvOptions` | `{}`    | —           |

**Returns**: `EnvInfo`

#### `getEnvInfo`

```ts
getEnvInfo(): EnvInfo
```

**Returns**: `EnvInfo`

#### `isBrowser`

```ts
isBrowser(): boolean
```

**Returns**: `boolean`

#### `isElectron`

```ts
isElectron(): boolean
```

**Returns**: `boolean`

#### `isMobile`

```ts
isMobile(): boolean
```

**Returns**: `boolean`

#### `isIOS`

```ts
isIOS(): boolean
```

**Returns**: `boolean`

#### `isAndroid`

```ts
isAndroid(): boolean
```

**Returns**: `boolean`

#### `isWeChat`

```ts
isWeChat(): boolean
```

**Returns**: `boolean`

#### `isStandalone`

```ts
isStandalone(): boolean
```

**Returns**: `boolean`

#### `getQueryParam`

```ts
getQueryParam(name: string, search?: string): string | null
```

| Parameter | Type     | Default | Description |
| --------- | -------- | ------- | ----------- |
| `name`    | `string` | —       | —           |
| `search?` | `string` | —       | —           |

**Returns**: `string | null`

### Type definitions

#### `EnvInfo`

| Field        | Type      | Default | Description |
| ------------ | --------- | ------- | ----------- |
| `browser`    | `boolean` | `—`     | —           |
| `electron`   | `boolean` | `—`     | —           |
| `mobile`     | `boolean` | `—`     | —           |
| `ios`        | `boolean` | `—`     | —           |
| `android`    | `boolean` | `—`     | —           |
| `wechat`     | `boolean` | `—`     | —           |
| `standalone` | `boolean` | `—`     | —           |

#### `ParseEnvOptions`

| Field            | Type      | Default | Description |
| ---------------- | --------- | ------- | ----------- |
| `coarsePointer?` | `boolean` | `—`     | —           |
| `standalone?`    | `boolean` | `—`     | —           |
