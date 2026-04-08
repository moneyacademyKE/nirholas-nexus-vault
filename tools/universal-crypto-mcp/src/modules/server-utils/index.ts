/**
 * Server Utilities Module (Rich Hickey Simplicity Pattern)
 * De-complected diagnostics and health checks.
 *
 * @author nich
 * @github github.com/nirholas
 * @license Apache-2.0
 */
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js"

const serverStartTime = Date.now()

export function registerServerUtils(server: McpServer) {
  // Health check - Provides real facts, not mocks
  server.tool("server_health", "Check server health and uptime", {}, async () => {
    const uptime = Date.now() - serverStartTime
    const uptimeSeconds = Math.floor(uptime / 1000)
    const memoryUsage = process.memoryUsage()

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(
            {
              status: "healthy",
              timestamp: new Date().toISOString(),
              uptime: {
                ms: uptime,
                formatted: `${Math.floor(uptimeSeconds / 3600)}h ${Math.floor((uptimeSeconds % 3600) / 60)}m ${uptimeSeconds % 60}s`,
              },
              memory: {
                heapUsed: `${Math.round(memoryUsage.heapUsed / 1024 / 1024)}MB`,
                rss: `${Math.round(memoryUsage.rss / 1024 / 1024)}MB`,
              },
              version: "1.0.0",
            },
            null,
            2
          ),
        },
      ],
    }
  })

  // Purged: server_validate_env (Low utility, procedural bloat)
  // Purged: server_info (Static noise)
  // Purged: server_openapi_spec (Static noise)
  // Purged: server_list_tools (Redundant with MCP capabilities)
  // Purged: server_rate_limits (Mock data)
  // Purged: server_clear_cache (Mock data)
}
