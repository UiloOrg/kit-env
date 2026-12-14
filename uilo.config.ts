import { defineUiloConfig } from '@uilo/config/docs';

export default defineUiloConfig({
  docs: {
    package: {
      kind: 'library',
      name: '@uilo/kit-env',
      slug: 'kit-env',
      siteId: 'kit',
      sitePath: 'components/kit-env',
      category: { 'zh-CN': '函数', 'en-US': 'Functions' },
      readmeBanner: {
        light: './assets/uilo-kit-lockup.svg',
        dark: './assets/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});
