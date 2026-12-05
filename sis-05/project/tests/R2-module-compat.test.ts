import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { describe, expect, test } from 'vitest'

// R2: Nuxt silently disables a module whose `meta.compatibility.nuxt` range does not match the
// installed Nuxt ("Module @nuxt/icon is disabled due to incompatibility issues"). The build still
// succeeds, but every <Icon> on the page renders nothing.

const require = createRequire(import.meta.url)
const nuxtVersion: string = require('nuxt/package.json').version

const config = readFileSync('nuxt.config.ts', 'utf8')
const modules = [...(config.match(/modules:\s*\[([^\]]*)\]/)?.[1] ?? '').matchAll(/'([^']+)'/g)].map((m) => m[1])

function parse(v: string): number[] {
  return v.replace(/^[^\d]*/, '').split('-')[0].split('.').map((n) => Number(n) || 0)
}

function cmp(a: number[], b: number[]): number {
  for (let i = 0; i < 3; i++) if ((a[i] ?? 0) !== (b[i] ?? 0)) return (a[i] ?? 0) - (b[i] ?? 0)
  return 0
}

/** Supports the forms modules actually use: ">=x.y.z", "^x.y.z", "*", joined by "||". */
export function satisfies(version: string, range: string): boolean {
  const v = parse(version)
  return range.split('||').map((r) => r.trim()).some((r) => {
    if (r === '' || r === '*') return true
    // A compound range such as ">=3.0.0 <4.0.0" must not be half-read as ">=3.0.0": refuse it.
    if (/\s/.test(r)) throw new Error(`unsupported compound range "${r}"`)
    if (r.startsWith('>=')) return cmp(v, parse(r.slice(2))) >= 0
    if (r.startsWith('^')) { const b = parse(r.slice(1)); return v[0] === b[0] && cmp(v, b) >= 0 }
    throw new Error(`unsupported range "${r}"`)
  })
}

describe('R2 every configured Nuxt module is compatible with the installed Nuxt', () => {
  test('nuxt.config.ts lists the modules', () => {
    expect(modules).toEqual(expect.arrayContaining(['@nuxtjs/i18n', '@nuxt/icon']))
  })

  test.each(modules)('R2 %s accepts the installed nuxt', async (name) => {
    const mod = (await import(name)).default
    const meta = await mod.getMeta()
    const range: string = meta.compatibility?.nuxt ?? '*'
    expect(satisfies(nuxtVersion, range), `${name} needs nuxt ${range}, installed ${nuxtVersion}`).toBe(true)
  })
})
