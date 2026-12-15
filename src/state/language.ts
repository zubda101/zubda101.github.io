import { createPersistedStore } from './createPersistedStore'

export type Language = 'en' | 'ar'

/** The chosen UI language, saved in this browser under the key the app has always used ('lang'). It lives here so
 *  language gets the same cross-tab sync as everything else: switching language in one tab switches the others.
 *  Arabic is the default: a first visit, or anything but a saved 'en', opens in Arabic. */
export const languageStore = createPersistedStore<Language>({
  key: 'lang',
  empty: 'ar',
  parse: (raw) => (raw === 'en' ? 'en' : 'ar'),
  serialize: (lng) => lng,
})
