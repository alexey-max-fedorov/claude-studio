import { createHash } from "node:crypto"
import { describe, expect, it } from "vitest"
import pkg from "../../../package.json"
import { PINNED_EXTENSION_ID, startCommand } from "../start-command"

const BASE = "pnpm dlx claude-studio@3 --project /path/to/your/project"

describe("startCommand", () => {
  it("pins the ID derived from the manifest key", () => {
    const hex = createHash("sha256").update(Buffer.from(pkg.manifest.key, "base64")).digest("hex").slice(0, 32)
    expect([...hex].map((d) => String.fromCharCode(97 + parseInt(d, 16))).join("")).toBe(PINNED_EXTENSION_ID)
  })

  it("needs no extra origin for the pinned ID", () => {
    expect(startCommand(PINNED_EXTENSION_ID)).toBe(BASE)
    expect(startCommand(undefined)).toBe(BASE)
  })

  it.each(["bpcmnngncojfbddicenjebaglkdplodk", "knpkeoomdmfpbgoofoocidkbfppabobb"])("allows the store origin %s", (id) => {
    expect(startCommand(id)).toBe(`${BASE} --allow-origin chrome-extension://${id}`)
  })
})
