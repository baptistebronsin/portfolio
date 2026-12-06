import { getCollection, type CollectionEntry } from 'astro:content'
import { locales, pickLang, type Locale } from './i18n'

export type Name = 'project' | 'article' | 'openSource' | 'talk'

// An entry with its language, taken from its folder (content/<collection>/<lang>/…).
export type Entry<C extends Name> = CollectionEntry<C> & { lang: Locale }

// Published entries, newest first, one per permalink: the version in `locale`
// when it exists, otherwise another language (its `lang` then differs from
// `locale`, which the UI flags with <LangNotice>).
export async function getPublished<C extends Name>(
  name: C,
  locale: Locale,
  { homepage = false } = {},
): Promise<Entry<C>[]> {
  const versions = new Map<string, Entry<C>[]>()
  for (const entry of (await getCollection(name)) as CollectionEntry<C>[]) {
    const { data } = entry
    if (homepage && !data.isDisplayedOnHomepage) continue
    if (!import.meta.env.DEV && isDraftData(data)) continue
    const lang = entry.id.split('/')[0] as Locale
    if (!locales.includes(lang)) {
      throw new Error(`${name} "${entry.id}" must be in a language folder: ${locales.map((l) => `${l}/`).join(' or ')}`)
    }
    versions.set(data.permalink, [...(versions.get(data.permalink) ?? []), { ...entry, lang }])
  }

  return [...versions.values()]
    .map((list) => pickLang(list, (e) => e.lang, locale))
    .sort((a, b) => (b.data.publishedAt?.getTime() ?? 0) - (a.data.publishedAt?.getTime() ?? 0))
}

type Publishable = { isAvailable: boolean; publishedAt?: Date }

function isDraftData(data: Publishable): boolean {
  return !data.isAvailable || (!!data.publishedAt && data.publishedAt > new Date())
}

// Unpublished entries are listed in dev only; this flags them there.
export function isDraft(data: Publishable): boolean {
  return import.meta.env.DEV && isDraftData(data)
}
