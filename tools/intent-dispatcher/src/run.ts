import { IntentDispatcher } from "./index.js"
import axios from "axios"

async function main() {
  console.log("[Launcher] Initializing Nirholas Intent Dispatcher (HTTP Bridge Mode)...")
  
  const dispatcher = new IntentDispatcher()
  const UCM_ENDPOINT = process.env.UCM_ENDPOINT || "http://localhost:3001"
  
  console.log(`[Launcher] Mapping Universal Crypto MCP via ${UCM_ENDPOINT}`)
  
  // Register the Universal Crypto MCP bridge
  dispatcher.register("universal-crypto-mcp", async (action: string, params: Record<string, any>) => {
    try {
      // Standard MCP-via-HTTP request pattern
      const response = await axios.post(`${UCM_ENDPOINT}/call`, {
        method: action,
        params: params
      })
      return response.data
    } catch (error: any) {
      throw new Error(`UCM Bridge Error for '${action}': ${error.message}`)
    }
  })
  
  dispatcher.startWatching()
  console.log("[Launcher] System Ready. Awaiting Intent Values in data/intents/pending...")
  console.log("[Launcher] Note: Ensure Universal Crypto MCP is running at http://localhost:3001")
}

main().catch(console.error)
