/**
 * AI Prompt Templates Module (Rich Hickey Simplicity Pattern)
 * De-complected prompt execution from prompt data.
 */
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js"
import { z } from "zod"
import { PROMPT_TEMPLATES } from "@/resources/prompts.js"

export function registerAIPrompts(server: McpServer) {
  // List available prompts - Provides data map from resources
  server.tool(
    "prompt_list",
    "List all available AI prompt templates",
    {},
    async () => {
      const list = Object.entries(PROMPT_TEMPLATES).map(([id, t]) => ({
        id,
        name: t.name,
        variables: t.variables,
      }))

      return {
        content: [{ type: "text", text: JSON.stringify({ templates: list }, null, 2) }]
      }
    }
  )

  // Generate prompt - Functional transformation of data
  server.tool(
    "prompt_generate",
    "Generate a prompt by filling in template variables",
    {
      templateId: z.string().describe("Template ID"),
      variables: z.record(z.string()).describe("Variable values"),
    },
    async ({ templateId, variables }) => {
      const template = (PROMPT_TEMPLATES as any)[templateId]
      if (!template) return { content: [{ type: "text", text: "Template not found" }], isError: true }

      let prompt = template.template
      for (const [key, value] of Object.entries(variables)) {
        prompt = prompt.replace(new RegExp(`{${key}}`, "g"), value)
      }

      return {
        content: [{ type: "text", text: JSON.stringify({ prompt }, null, 2) }]
      }
    }
  )
}
