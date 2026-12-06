// Run: node src/lib/i18n.test.ts
import assert from 'node:assert/strict'
import { pickLang, switchLocale } from './i18n.ts'

const v = (lang: 'en' | 'fr') => ({ lang })
assert.equal(pickLang([v('en'), v('fr')], (x) => x.lang, 'fr').lang, 'fr')       // translation exists
assert.equal(pickLang([v('fr'), v('en')], (x) => x.lang, 'en').lang, 'en')       // order of files doesn't matter
assert.equal(pickLang([v('fr')], (x) => x.lang, 'en').lang, 'fr')                // fallback to the only version

assert.equal(switchLocale('/projects/beep', 'fr'), '/fr/projects/beep')
assert.equal(switchLocale('/fr/projects/beep', 'en'), '/projects/beep')
assert.equal(switchLocale('/fr', 'en'), '/')
assert.equal(switchLocale('/', 'fr'), '/fr')
console.log('i18n ok')
