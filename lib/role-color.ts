import type { CSSProperties } from "react"

export function roleColor(color?: [string, string]): CSSProperties | undefined {
  if (!color) return undefined
  return { ["--role-light" as string]: color[0], ["--role-dark" as string]: color[1] }
}
