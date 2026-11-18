import { describe, expect, it } from 'vitest';

import {
  getEnvInfo,
  getQueryParam,
  isAndroid,
  isBrowser,
  isIOS,
  isMobile,
  isStandalone,
  isWeChat,
  parseEnvInfo,
} from '../src';

const IOS_UA =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1';
const ANDROID_UA =
  'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Mobile Safari/537.36';
const WECHAT_UA = `${IOS_UA} MicroMessenger/8.0.42`;
const ELECTRON_UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) UiloLauncher/1.0.0 Electron/32.0.0 Safari/537.36';

describe('parseEnvInfo', () => {
  it('识别 iOS', () => {
    const info = parseEnvInfo(IOS_UA);
    expect(info.ios).toBe(true);
    expect(info.mobile).toBe(true);
    expect(info.android).toBe(false);
  });

  it('识别 Android', () => {
    const info = parseEnvInfo(ANDROID_UA);
    expect(info.android).toBe(true);
    expect(info.mobile).toBe(true);
  });

  it('识别微信与 Electron', () => {
    expect(parseEnvInfo(WECHAT_UA).wechat).toBe(true);
    expect(parseEnvInfo(ELECTRON_UA).electron).toBe(true);
  });

  it('桌面 UA 判定为非移动端', () => {
    const info = parseEnvInfo('Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0)');
    expect(info.mobile).toBe(false);
  });

  it('粗指针与独立运行特征参与判定', () => {
    const info = parseEnvInfo('Mozilla/5.0 (Macintosh)', {
      coarsePointer: true,
      standalone: true,
    });
    expect(info.mobile).toBe(true);
    expect(info.standalone).toBe(true);
  });
});

describe('环境快捷方法', () => {
  it('浏览器环境返回 true', () => {
    expect(isBrowser()).toBe(true);
    expect(getEnvInfo().browser).toBe(true);
  });

  it('桌面 Chromium 下移动端判定为 false', () => {
    expect(isMobile()).toBe(false);
    expect(isIOS()).toBe(false);
    expect(isAndroid()).toBe(false);
    expect(isWeChat()).toBe(false);
    expect(isStandalone()).toBe(false);
  });

  it('读取查询参数', () => {
    expect(getQueryParam('env', '?env=dev')).toBe('dev');
    expect(getQueryParam('missing', '?env=dev')).toBeNull();
  });
});
