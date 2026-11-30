import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['ua', 'ru', 'en'],
  defaultLocale: 'ua',
  localePrefix: 'always',
  // The URL prefix "ua" is not a valid hreflang code. Alternate links are
  // set in middleware with the language code "uk".
  alternateLinks: false,
});
