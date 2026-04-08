/**
 * Presenter Utility (Rich Hickey Simplicity Pattern)
 * De-complecting domain logic from MCP content representation.
 *
 * @author nirholas
 * @license Apache-2.0
 */

import { type FetchResult } from "./fetcher.js"

export type McpContent = { type: "text"; text: string }
export type McpResult = { content: McpContent[] }

/**
 * Present a FetchResult as MCP Content
 */
export function presentResult<T>(
  result: FetchResult<T>,
  formatter: (data: T) => string
): McpResult {
  if (result.type === "error") {
    return {
      content: [{ type: "text", text: `Error: ${result.message}` }]
    }
  }

  return {
    content: [{ type: "text", text: formatter(result.data) }]
  }
}

/**
 * Present an object as a labeled list (simplicity utility)
 */
export function formatDataMap(
  data: Record<string, string | number | boolean | undefined>,
  label?: string
): string {
  let text = label ? `${label}:\n` : ""
  for (const [key, value] of Object.entries(data)) {
    if (value !== undefined) {
      text += `  ${key}: ${value}\n`
    }
  }
  return text
}
