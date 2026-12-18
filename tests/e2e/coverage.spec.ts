import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('环境识别：UA 解析、快捷方法、媒体查询回退与查询参数', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/?from=e2e');
  await expect(page.locator('#env-demo')).toBeVisible();
  await captureStep(page, testInfo, '01-entry', { selector: '#env-demo', kind: 'focus' });

  await page.locator('#env-run').click();
  const log = page.locator('#env-log');
  await expect(log).toHaveAttribute('data-done', 'true');
  await expect(log).toContainText('ios=true|true|false');
  await expect(log).toContainText('android=true|true|false');
  await expect(log).toContainText('wechat=true');
  await expect(log).toContainText('electron=true');
  await expect(log).toContainText('desktop=false|false|false');
  await expect(log).toContainText('options=true|true');
  await expect(log).toContainText('browser=true');
  await expect(log).toContainText('shortcuts=true|false|false|false|false|false|false');
  await expect(log).toContainText('plainStandalone=false');
  await expect(log).toContainText('pwaStandalone=true');
  await expect(log).toContainText('withoutMatchMedia=true|false|false');
  await expect(log).toContainText('standaloneMedia=true');
  await expect(log).toContainText('param=dev|null|e2e');
  await captureStep(page, testInfo, '02-result', { selector: '#env-log', kind: 'after' });

  expect(errors).toEqual([]);
});
