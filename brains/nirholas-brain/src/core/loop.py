"""
Strategic Execution Loop (Brain)

Orchestrates reasoning and dispatches intents to the tactical dispatcher.
Follows the Decision-Action separation principle.
"""

import os
import time
import uuid
from dispatch import IntentDispatcherBridge

def run_strategy_step(bridge: IntentDispatcherBridge):
    print("[Brain] Evaluating market conditions (Strategic Layer)...")
    
    # Decisions: What to do (Reasoning Logic)
    # HICKEY QUALITY: The "Reasoning" is now a first-class value in the substrate.
    reasoning = "The market is volatile. Fetching top 8 assets to maintain tactical situational awareness."
    
    intent = {
        "id": str(uuid.uuid4()),
        "type": "INTENT",
        "target": "universal-crypto-mcp",
        "action": "coingecko_get_prices",
        "parameters": {
            "ids": ["bitcoin", "ethereum", "solana", "binancecoin", "ripple", "cardano", "dogecoin", "polkadot"],
            "vsCurrencies": ["usd"]
        },
        "created_at": int(time.time() * 1000),
        "reasoning_context": reasoning
    }
    
    print(f"[Brain] Strategic Decision: {reasoning}")
    
    # Execution: Dispatching the Intent
    intent_id = bridge.dispatch(intent)
    print(f"[Brain] Intent {intent_id} published to substrate.")
    
    return intent_id

if __name__ == "__main__":
    bridge = IntentDispatcherBridge()
    while True:
        try:
            run_strategy_step(bridge)
            print("[Brain] Awaiting results (Epochal Time Step)...")
            time.sleep(2) # High-frequency decision cycle
        except KeyboardInterrupt:
            print("[Brain] Strategy loop terminated by user.")
            break
        except Exception as e:
            print(f"[Brain] Strategy loop error: {e}")
            time.sleep(5)
