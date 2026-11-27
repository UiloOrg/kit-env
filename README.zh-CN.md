# @uilo/kit-env

[English](https://github.com/UiloOrg/kit-env/blob/main/README.md) | 简体中文

浏览器与容器环境识别：移动端、iOS / Android、微信、Electron、独立应用（PWA）与查询参数。

- 文档：[uilo.dev/zh-CN/components/kit-env](https://uilo.dev/zh-CN/components/kit-env)

## 安装

```bash
pnpm add @uilo/kit-env
```

## 使用

```ts
import { getEnvInfo, isMobile, isWeChat, getQueryParam } from '@uilo/kit-env';

if (isMobile() && isWeChat()) {
  // 微信内移动端分支
}
const env = getQueryParam('__env');
```

- `parseEnvInfo(ua, options)` 为纯函数，便于在非浏览器环境测试。
- 粗指针（`pointer: coarse`）参与移动端判定，避免仅靠 UA 误判平板/触屏设备。
- 不包含业务域名或部署环境判断；环境标识由调用方传入或读取查询参数。
