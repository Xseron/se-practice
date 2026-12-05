import { readFileSync } from 'node:fs'
import { describe, expect, test } from 'vitest'

// R1: CI must install exactly what pnpm-lock.yaml pins. pnpm ignores a lockfile written by a newer
// major ("Ignoring not compatible lockfile") and resolves fresh versions, so the deployed site is
// built from packages nobody tested locally.

const workflow = readFileSync('.github/workflows/build.yml', 'utf8')
const lockfile = readFileSync('pnpm-lock.yaml', 'utf8')

describe('R1 CI installs the locked dependencies', () => {
  test('R1 the CI pnpm major matches the lockfile major', () => {
    const lockMajor = lockfile.match(/^lockfileVersion:\s*'?(\d+)/m)?.[1]
    const setup = workflow.match(/pnpm\/action-setup@[\s\S]*?version:\s*'?(\d+)/)?.[1]
    expect(lockMajor, 'lockfileVersion in pnpm-lock.yaml').toBeDefined()
    expect(setup, 'pnpm version in .github/workflows/build.yml').toBe(lockMajor)
  })

  test('R1 the CI install refuses to change the lockfile', () => {
    const installLines = workflow.split('\n').filter((l) => /\bpnpm install\b/.test(l))
    expect(installLines.length).toBeGreaterThan(0)
    for (const line of installLines) expect(line).toContain('--frozen-lockfile')
  })
})
