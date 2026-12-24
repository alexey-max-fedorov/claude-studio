/** The ID pinned by the manifest `key`; the agent allows only this origin by default. */
export const PINNED_EXTENSION_ID = "geiimncmpakilhfdnkmcbgabpchhllol"

const BASE = "pnpm dlx claude-studio@3 --project /path/to/your/project"

/** Store builds get their own ID, so the agent rejects them unless the command allows that origin. */
export function startCommand(extensionId: string | undefined): string {
  if (!extensionId || extensionId === PINNED_EXTENSION_ID) return BASE
  return `${BASE} --allow-origin chrome-extension://${extensionId}`
}
