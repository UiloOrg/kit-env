# @uilo/kit-env

English | [简体中文](https://github.com/UiloOrg/kit-env/blob/main/README.zh-CN.md)

Browser and container detection: mobile, iOS / Android, WeChat, Electron, standalone (PWA) and query params.

- Documentation: [uilo.dev/components/kit-env](https://uilo.dev/components/kit-env)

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
