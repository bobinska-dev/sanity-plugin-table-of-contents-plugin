import { defineLocaleResourceBundle } from 'sanity/i18n'

export const EnglishResourceBundle = defineLocaleResourceBundle({
  locale: 'en-US',
  namespace: 'table-of-contents',
  resources: () => import('./resources'),
})
