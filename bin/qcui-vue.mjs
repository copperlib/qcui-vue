#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const packageRoot = path.resolve(__dirname, '..')
const skillSource = path.join(packageRoot, 'skills', 'qcui-vue')

function printHelp() {
  console.log(`qcui-vue CLI

Usage:
  qcui-vue init-skill [options]

Options:
  --claude        Install skill into .claude/skills/qcui-vue
  --cursor        Install skill into .cursor/skills/qcui-vue
  --dir <path>    Install skill into a custom directory
  --force         Overwrite existing destination directory
  -h, --help      Show help
`)
}

const args = process.argv.slice(2)

if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
  printHelp()
  process.exit(0)
}

const command = args[0]
if (command !== 'init-skill') {
  console.error(`Unknown command: ${command}`)
  printHelp()
  process.exit(1)
}

let targetRel = path.join('.agents', 'skills', 'qcui-vue')
let force = false

for (let i = 1; i < args.length; i += 1) {
  const arg = args[i]
  if (arg === '--claude') {
    targetRel = path.join('.claude', 'skills', 'qcui-vue')
  } else if (arg === '--cursor') {
    targetRel = path.join('.cursor', 'skills', 'qcui-vue')
  } else if (arg === '--force') {
    force = true
  } else if (arg === '--dir') {
    const next = args[i + 1]
    if (!next) {
      console.error('Missing value for --dir')
      process.exit(1)
    }
    targetRel = next
    i += 1
  } else {
    console.error(`Unknown option: ${arg}`)
    printHelp()
    process.exit(1)
  }
}

if (!fs.existsSync(skillSource)) {
  console.error(`Skill source directory not found: ${skillSource}`)
  process.exit(1)
}

const targetDir = path.resolve(process.cwd(), targetRel)

if (fs.existsSync(targetDir) && !force) {
  console.error(`Destination already exists: ${targetDir} (pass --force to overwrite)`)
  process.exit(1)
}

fs.mkdirSync(path.dirname(targetDir), { recursive: true })
fs.cpSync(skillSource, targetDir, { recursive: true, force: true })
console.log(`Installed qcui-vue AI skill to ${targetDir}`)
