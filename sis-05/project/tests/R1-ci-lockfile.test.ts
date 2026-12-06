import { readFileSync } from 'node:fs'
import { describe, expect, test } from 'vitest'

// R1: CI must install exactly what pnpm-lock.yaml pins. pnpm ignores a lockfile written by a newer
// major ("Ignoring not compatible lockfile") and resolves fresh versions, so the deployed site is
// built from packages nobody tested locally.

const workflow = readFileSync('.github/workflows/build.yml', 'utf8')
const lockfile = readFileSync('pnpm-lock.yaml', 'utf8')

describe('R1 CI installs the locked dependencies', () => {
  test('R1 the CI pnpm can read the lockfile format', () => {
    const lockMajor = Number(lockfile.match(/^lockfileVersion:\s*['"]?(\d+)/m)?.[1])
    // Only the `with:` block of the pnpm/action-setup step, so `node-version:` further down never matches.
    const step = workflow.match(/uses:\s*pnpm\/action-setup@\S+\s*\n\s*with:\s*\n((?:\s{6,}\S.*\n?)+)/)?.[1] ?? ''
    const pnpmMajor = Number(step.match(/^\s*version:\s*['"]?(\d+)/m)?.[1])
    expect(lockMajor, 'lockfileVersion in pnpm-lock.yaml').toBeGreaterThan(0)
    // Lockfile format 9.0 is written and read by pnpm 9 and 10; pnpm 8 ignores it and re-resolves.
    expect(pnpmMajor, 'pnpm version of pnpm/action-setup in build.yml').toBeGreaterThanOrEqual(lockMajor)
  })

  test('R1 the CI install refuses to change the lockfile', () => {
    const installLines = workflow.split('\n').filter((l) => /\bpnpm (install|i)\b/.test(l))
    expect(installLines.length).toBeGreaterThan(0)
    for (const line of installLines) expect(line).toMatch(/--frozen-lockfile(?!=false)(\s|$)/)
  })
})
