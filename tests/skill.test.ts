import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { describe, expect, it } from 'vitest'
import { components } from '../src/components'

const rootDir = path.resolve(__dirname, '..')
const skillDir = path.join(rootDir, 'skills', 'qcui-vue')
const skillMdPath = path.join(skillDir, 'SKILL.md')

describe('AI skill package & CLI', () => {
  it('has valid SKILL.md frontmatter and resolves all relative links', () => {
    const content = fs.readFileSync(skillMdPath, 'utf8')
    expect(content.startsWith('---\n')).toBe(true)
    expect(content).toMatch(/^name:\s*qcui-vue$/m)
    expect(content).toMatch(/^description:/m)

    const links = [...content.matchAll(/\]\((\.[^)]+)\)/g)].map((m) => m[1])
    expect(links.length).toBeGreaterThanOrEqual(9)
    for (const rel of links) {
      const target = path.resolve(skillDir, rel)
      expect(fs.existsSync(target), `Missing linked file: ${rel}`).toBe(true)
    }
  })

  it('documents every exported component in SKILL.md and references/', () => {
    const skillContent = fs.readFileSync(skillMdPath, 'utf8')
    const refsDir = path.join(skillDir, 'references')
    const refFiles = fs.readdirSync(refsDir).filter((f) => f.endsWith('.md'))
    const allRefsContent = refFiles.map((f) => fs.readFileSync(path.join(refsDir, f), 'utf8')).join('\n')

    const componentNames = Object.keys(components)
    expect(componentNames.length).toBe(44)

    for (const name of componentNames) {
      expect(skillContent, `${name} missing from SKILL.md`).toContain(name)
      expect(allRefsContent, `${name} missing from references/*.md`).toContain(name)
    }
  })

  it('ships valid llms.txt and .agents/skills.json', () => {
    const llms = fs.readFileSync(path.join(rootDir, 'llms.txt'), 'utf8')
    expect(llms).toContain('./skills/qcui-vue/SKILL.md')

    const skillsJson = JSON.parse(fs.readFileSync(path.join(rootDir, '.agents', 'skills.json'), 'utf8'))
    expect(skillsJson.entries?.[0]?.path).toBe('skills')
  })

  it('installs the skill cleanly via bin/qcui-vue.mjs init-skill', () => {
    const tmpBase = fs.mkdtempSync(path.join(os.tmpdir(), 'qcui-skill-test-'))
    try {
      const target = path.join(tmpBase, '.agents', 'skills', 'qcui-vue')
      const cli = path.join(rootDir, 'bin', 'qcui-vue.mjs')
      const out = execFileSync(process.execPath, [cli, 'init-skill', '--dir', target], {
        encoding: 'utf8',
      })
      expect(out).toContain('Installed qcui-vue AI skill')
      expect(fs.existsSync(path.join(target, 'SKILL.md'))).toBe(true)
      expect(fs.existsSync(path.join(target, 'references', 'forms-validation.md'))).toBe(true)
      expect(fs.existsSync(path.join(target, 'examples', 'crud-page.vue'))).toBe(true)
    } finally {
      fs.rmSync(tmpBase, { recursive: true, force: true })
    }
  })
})
