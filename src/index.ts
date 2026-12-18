/** 浏览器/容器环境信息。 */
export interface EnvInfo {
  browser: boolean;
  electron: boolean;
  mobile: boolean;
  ios: boolean;
  android: boolean;
  wechat: boolean;
  standalone: boolean;
}

/** 环境识别选项。 */
export interface ParseEnvOptions {
  /** 触屏指针（粗指针）。 */
  coarsePointer?: boolean;
  /** 是否以独立应用（PWA）方式运行。 */
  standalone?: boolean;
}

const IPHONE = /iPhone|iPad|iPod/i;
const ANDROID = /Android/i;
const MOBILE = /Android|iPhone|iPad|iPod|Mobile/i;
const WECHAT = /MicroMessenger/i;
const ELECTRON = /Electron\//i;

/**
 * 根据 UA 与运行特征识别环境，纯函数便于测试。
 * @param userAgent 用户代理字符串。
 * @param options 指针与独立运行特征。
 */
export const parseEnvInfo = (userAgent: string, options: ParseEnvOptions = {}): EnvInfo => {
  const ios = IPHONE.test(userAgent);
  const android = ANDROID.test(userAgent);
  return {
    browser: typeof window !== 'undefined' && typeof document !== 'undefined',
    electron: ELECTRON.test(userAgent),
    mobile: MOBILE.test(userAgent) || Boolean(options.coarsePointer),
    ios,
    android,
    wechat: WECHAT.test(userAgent),
    standalone: Boolean(options.standalone),
  };
};

const matchesMedia = (query: string): boolean =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia(query).matches;

const isStandaloneNavigator = (): boolean =>
  typeof window !== 'undefined' &&
  Boolean((window.navigator as Navigator & { standalone?: boolean }).standalone);

/** 读取当前运行环境。 */
export const getEnvInfo = (): EnvInfo => {
  const ua = typeof navigator === 'undefined' ? '' : navigator.userAgent;
  const coarsePointer = matchesMedia('(pointer: coarse)');
  const standalone = matchesMedia('(display-mode: standalone)') || isStandaloneNavigator();
  return parseEnvInfo(ua, { coarsePointer, standalone });
};

/** 是否为浏览器环境。 */
export const isBrowser = (): boolean =>
  typeof window !== 'undefined' && typeof document !== 'undefined';

/** 是否运行在 Electron 渲染进程。 */
export const isElectron = (): boolean => getEnvInfo().electron;

/** 是否为移动端。 */
export const isMobile = (): boolean => getEnvInfo().mobile;

/** 是否为 iOS。 */
export const isIOS = (): boolean => getEnvInfo().ios;

/** 是否为 Android。 */
export const isAndroid = (): boolean => getEnvInfo().android;

/** 是否在微信内。 */
export const isWeChat = (): boolean => getEnvInfo().wechat;

/** 是否以独立应用（PWA）方式运行。 */
export const isStandalone = (): boolean => getEnvInfo().standalone;

/**
 * 读取 URL 查询参数。
 * @param name 参数名。
 * @param search 查询串，默认当前地址。
 */
export const getQueryParam = (name: string, search?: string): string | null =>
  new URLSearchParams(search ?? (typeof location === 'undefined' ? '' : location.search)).get(name);
