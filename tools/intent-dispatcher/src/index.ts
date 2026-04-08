import * as fs from "fs"
import * as path from "path"

export interface Intent {
  id: string
  type: "INTENT"
  target: string
  action: string
  parameters: Record<string, any>
  created_at: number
  reasoning_context?: string
}

export interface ExecutionResult {
  id: string
  success: boolean
  value?: any
  error?: string
  epochalTimestamp: number
}

export class IntentDispatcher {
  private readonly INTENT_DIR = "/Users/moe/Documents/nirholas/data/intents/pending"
  private readonly RESULT_DIR = "/Users/moe/Documents/nirholas/data/intents/results"
  private readonly AUDIT_DIR = "/Users/moe/Documents/nirholas/data/intents/audit"

  constructor(private readonly registry: Map<string, any> = new Map()) {
    if (!fs.existsSync(this.INTENT_DIR)) fs.mkdirSync(this.INTENT_DIR, { recursive: true })
    if (!fs.existsSync(this.RESULT_DIR)) fs.mkdirSync(this.RESULT_DIR, { recursive: true })
    if (!fs.existsSync(this.AUDIT_DIR)) fs.mkdirSync(this.AUDIT_DIR, { recursive: true })
  }

  /**
   * Register a capability (e.g. an MCP Client or SDK wrapper)
   */
  register(target: string, executor: (action: string, params: Record<string, any>) => Promise<any>) {
    this.registry.set(target, executor)
    console.log(`[Dispatcher] Registered capability: ${target}`)
  }

  /**
   * Watch for incoming intents from the filesystem (cross-language bridge)
   */
  startWatching() {
    console.log(`[Dispatcher] Watching for intents in ${this.INTENT_DIR}...`)
    fs.watch(this.INTENT_DIR, async (eventType: string, filename: string | null) => {
      if (eventType === "rename" && filename?.endsWith(".json")) {
        const filePath = path.join(this.INTENT_DIR, filename)
        if (fs.existsSync(filePath)) {
          await this.processIntentFile(filePath)
        }
      }
    })
  }

  private async processIntentFile(filePath: string) {
    try {
      const content = fs.readFileSync(filePath, "utf8")
      const intent = JSON.parse(content) as Intent
      
      console.log(`[Dispatcher] Processing intent ${intent.id} from ${intent.target}...`)
      
      const result = await this.dispatch(intent)
      
      // Write result back to data substrate
      const resultPath = path.join(this.RESULT_DIR, `${intent.id}.json`)
      fs.writeFileSync(resultPath, JSON.stringify(result, null, 2))
      
      // Phase 4: Archival instead of Deletion (Pure Observability Audit)
      const auditPath = path.join(this.AUDIT_DIR, `${intent.id}_intent.json`)
      fs.renameSync(filePath, auditPath)
      
      console.log(`[Dispatcher] Intent ${intent.id} completed. Audit log written.`)
    } catch (error) {
      console.error(`[Dispatcher] Failed to process intent file: ${error}`)
    }
  }

  /**
   * Execute a pure intent object. The Brain never needs to know how this executes.
   */
  async dispatch(intent: Intent): Promise<ExecutionResult> {
    const intentId = intent.id || "untracked"
    
    if (intent.type !== "INTENT") {
      return { id: intentId, success: false, error: "Invalid Object passed. Expected Intent value.", epochalTimestamp: Date.now() }
    }

    const executor = this.registry.get(intent.target)
    if (!executor) {
      return { 
        id: intentId,
        success: false, 
        error: `No tactical executor registered for target: ${intent.target}`, 
        epochalTimestamp: Date.now() 
      }
    }

    try {
      const result = await executor(intent.action, intent.parameters)
      return {
        id: intentId,
        success: true,
        value: result,
        epochalTimestamp: Date.now()
      }
    } catch (error: any) {
      return {
        id: intentId,
        success: false,
        error: error.message || "Unknown execution error",
        epochalTimestamp: Date.now()
      }
    }
  }
}
