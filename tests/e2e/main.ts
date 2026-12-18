import '../../../../commons/tokens/src/styles/tokens.css';
import {
  getEnvInfo,
  getQueryParam,
  isAndroid,
  isBrowser,
  isElectron,
  isIOS,
  isMobile,
  isStandalone,
  isWeChat,
  parseEnvInfo,
} from '@uilo/kit-env';

const root = document.querySelector<HTMLElement>('#app');
if (!root) throw new Error('Missing #app');

root.innerHTML = `
  <section id="env-demo" class="demo">
    <h1>Env</h1>
    <p class="demo__hint">在真实浏览器中验证环境识别、媒体查询回退与查询参数读取。</p>
    <button id="env-run" type="button">运行环境场景</button>
    <pre id="env-log" class="demo__log">ready</pre>
  </section>
`;

const log = document.querySelector<HTMLPreElement>('#env-log');
const runButton = document.querySelector<HTMLButtonElement>('#env-run');
if (!log || !runButton) throw new Error('Missing env demo nodes');

type Recorder = (key: string, value: string) => void;

const entries: string[] = [];
const record: Recorder = (key, value) => {
  entries.push(`${key}=${value}`);
  log.textContent = entries.join('\n');
};

const withProperty = async <T>(
  target: object,
  key: PropertyKey,
  value: unknown,
  work: () => T | Promise<T>,
): Promise<T> => {
  const descriptor = Object.getOwnPropertyDescriptor(target, key);
  Object.defineProperty(target, key, { configurable: true, value });
  try {
    return await work();
  } finally {
    if (descriptor) Object.defineProperty(target, key, descriptor);
    else Reflect.deleteProperty(target, key);
  }
};

const mediaList = (query: string, matches: boolean): MediaQueryList =>
  ({
    matches,
    media: query,
    onchange: null,
    addListener: () => undefined,
    removeListener: () => undefined,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
    dispatchEvent: () => false,
  }) as MediaQueryList;

const IOS_UA =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1';
const ANDROID_UA =
  'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Mobile Safari/537.36';
const WECHAT_UA = `${IOS_UA} MicroMessenger/8.0.42`;
const ELECTRON_UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) UiloLauncher/1.0.0 Electron/32.0.0 Safari/537.36';

const runUaScenarios = (write: Recorder): void => {
  const ios = parseEnvInfo(IOS_UA);
  write('ios', `${ios.ios}|${ios.mobile}|${ios.android}`);
  const android = parseEnvInfo(ANDROID_UA);
  write('android', `${android.android}|${android.mobile}|${android.ios}`);
  write('wechat', String(parseEnvInfo(WECHAT_UA).wechat));
  write('electron', String(parseEnvInfo(ELECTRON_UA).electron));
  const desktop = parseEnvInfo('Mozilla/5.0 (Macintosh; Intel Mac OS X 14_0)');
  write('desktop', `${desktop.mobile}|${desktop.ios}|${desktop.android}`);
  const options = parseEnvInfo('Mozilla/5.0 (Macintosh)', {
    coarsePointer: true,
    standalone: true,
  });
  write('options', `${options.mobile}|${options.standalone}`);
};

const runShortcutScenarios = (write: Recorder): void => {
  const info = getEnvInfo();
  write('browser', String(info.browser));
  write(
    'shortcuts',
    [isBrowser(), isElectron(), isMobile(), isIOS(), isAndroid(), isWeChat(), isStandalone()].join(
      '|',
    ),
  );
};

const runMediaScenarios = async (write: Recorder): Promise<void> => {
  await withProperty(
    window,
    'matchMedia',
    (query: string): MediaQueryList => mediaList(query, false),
    async () => {
      write('plainStandalone', String(getEnvInfo().standalone));
      await withProperty(window.navigator, 'standalone', true, () => {
        write('pwaStandalone', String(getEnvInfo().standalone));
      });
    },
  );
  await withProperty(window, 'matchMedia', undefined, async () => {
    const guarded = getEnvInfo();
    write('withoutMatchMedia', `${guarded.browser}|${guarded.mobile}|${guarded.standalone}`);
  });
  await withProperty(
    window,
    'matchMedia',
    (query: string): MediaQueryList => mediaList(query, query === '(display-mode: standalone)'),
    async () => {
      write('standaloneMedia', String(getEnvInfo().standalone));
    },
  );
};

const runParamScenario = (write: Recorder): void => {
  const values = [
    getQueryParam('env', '?env=dev'),
    getQueryParam('missing', '?env=dev'),
    getQueryParam('from'),
  ];
  write('param', values.map((value) => String(value)).join('|'));
};

const runScenarios = async (): Promise<void> => {
  runUaScenarios(record);
  runShortcutScenarios(record);
  await runMediaScenarios(record);
  runParamScenario(record);
};

const runAll = async (): Promise<void> => {
  runButton.disabled = true;
  log.dataset.done = 'false';
  try {
    await runScenarios();
    log.dataset.done = 'true';
  } catch (error) {
    record('fatal', error instanceof Error ? error.message : String(error));
  } finally {
    runButton.disabled = false;
  }
};

runButton.addEventListener('click', () => {
  void runAll();
});
