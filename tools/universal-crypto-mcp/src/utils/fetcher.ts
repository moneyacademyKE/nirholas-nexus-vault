/**
 * Fetcher Utility (Rich Hickey Simplicity Pattern)
 * De-complects transport, headers, and error handling from domain logic.
 *
 * @author nirholas
 * @license Apache-2.0
 */

import { Logger } from "./logger.js"

export interface FetchOptions extends RequestInit {
  params?: Record<string, string | number | boolean | undefined>
  apiKeyEnv?: string
  apiKeyHeader?: string
  apiKeyPrefix?: string
}

export type FetchResult<T> =
  | { type: "success"; data: T }
  | { type: "error"; message: string; status?: number }

/**
 * Perform a network request and return a Value (not an exception)
 */
export async function fetchData<T>(
  url: string,
  options: FetchOptions = {}
): Promise<FetchResult<T>> {
  const { params, apiKeyEnv, apiKeyHeader, apiKeyPrefix, ...fetchOptions } = options

  try {
    const fullUrl = new URL(url)
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          fullUrl.searchParams.append(key, String(value))
        }
      })
    }

    const headers: Record<string, string> = {
      ...(fetchOptions.headers as Record<string, string>),
      accept: "application/json",
    }

    if (apiKeyEnv && apiKeyHeader) {
      const apiKey = process.env[apiKeyEnv]
      if (!apiKey) {
        return { type: "error", message: `${apiKeyEnv} not found in environment` }
      }
      headers[apiKeyHeader] = apiKeyPrefix ? `${apiKeyPrefix}${apiKey}` : apiKey
    }

    const response = await fetch(fullUrl.toString(), {
      ...fetchOptions,
      headers,
    })

    if (!response.ok) {
      const errorText = await response.text()
      return {
        type: "error",
        message: `API error (${response.status}): ${errorText}`,
        status: response.status,
      }
    }

    const data = await response.json()
    return { type: "success", data }
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error"
    return { type: "error", message: `Fetch failed: ${message}` }
  }
}
