import { readdirSync, readFileSync, statSync } from "node:fs"
import { join, relative } from "node:path"
import { describe, expect, it } from "vitest"

const ROOT = join(__dirname, "..")
const SCANNED = ["app", "components", "lib"]
const FORBIDDEN = [
  "@/components/site-header",
  "@/components/site-footer",
  "@/lib/env",
  "@/lib/sdk/site",
  "@/lib/sdk-landing",
  "@/components/sdk-landing/ui",
  "useSession",
  "AccountMenu",
  "AuthTrigger",
  "mongodb",
]

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) return sourceFiles(path)
    return /\.(ts|tsx)$/.test(name) && !/\.test\.tsx?$/.test(name) ? [path] : []
  })
}

describe("portability", () => {
  const files = SCANNED.flatMap((dir) => sourceFiles(join(ROOT, dir)))

  it("scans the site sources", () => {
    expect(files.length).toBeGreaterThan(10)
  })

  it.each(FORBIDDEN)("never references %s", (needle) => {
    const offenders = files.filter((file) => readFileSync(file, "utf8").includes(needle)).map((file) => relative(ROOT, file))
    expect(offenders).toEqual([])
  })
})
