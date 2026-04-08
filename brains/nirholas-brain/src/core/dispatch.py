"""
Intent Dispatch Bridge (Python Side)

Converts Python Intent objects into JSON values for the Node.js dispatcher.
Adheres to Rich Hickey's 'Instruction as Value' pattern.
"""

import os
import json
import uuid
import time
from typing import Dict, Any

# Root-relative path for the intent exchange
INTENT_DIR = "/Users/moe/Documents/nirholas/data/intents/pending"

class IntentDispatcherBridge:
    def __init__(self):
        os.makedirs(INTENT_DIR, exist_ok=True)

    def dispatch(self, intent: Dict[str, Any]) -> str:
        """
        Dispatches an intent to the shared data substrate.
        Returns the intent ID for tracking.
        """
        intent_id = intent.get("id", str(uuid.uuid4()))
        
        # Merge intent with defaults ensuring category purity
        intent_payload = {
            "id": intent_id,
            "type": "INTENT",
            "target": intent.get("target"),
            "action": intent.get("action"),
            "parameters": intent.get("parameters", {}),
            "created_at": intent.get("created_at", int(time.time() * 1000)),
            "reasoning_context": intent.get("reasoning_context")
        }
        
        file_path = os.path.join(INTENT_DIR, f"{intent_id}.json")
        with open(file_path, 'w') as f:
            json.dump(intent_payload, f, indent=2)
            
        return intent_id

# Example usage
if __name__ == "__main__":
    bridge = IntentDispatcherBridge()
    bridge.dispatch({
        "target": "universal-crypto-mcp",
        "action": "get_price",
        "parameters": {"symbol": "BTC/USDT"}
    })
