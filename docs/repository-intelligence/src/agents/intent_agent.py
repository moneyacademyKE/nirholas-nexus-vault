"""
Intent Worker - Demonstrates Rich Hickey's 'Instruction as Value' pattern.

This worker does NOT execute tasks directly or call MCP clients. 
Instead, it evaluates context and returns pure `Intent` data structures.
These are then dispatched to `tools/intent-dispatcher` for tactical execution.
"""

from typing import Dict, Any, List
from dataclasses import dataclass
import json

@dataclass
class Intent:
    target: str
    action: str
    parameters: Dict[str, Any]

    def to_dict(self) -> Dict[str, Any]:
        return {
            "type": "INTENT",
            "target": self.target,
            "action": self.action,
            "parameters": self.parameters
        }

class IntentAgent:
    """
    Pure Data Agent.
    Input: Current Context.
    Output: An explicit Intent value.
    No Side Effects.
    """
    
    def __init__(self, context_history: List[Dict[str, Any]] = None):
        self.context_history = context_history or []

    def decide_next_action(self, current_goal: str) -> Intent:
        """
        Pure function evaluating strategy based on pure context.
        """
        # Example strategy logic: if discovering, we use the github tool
        if "discover" in current_goal.lower():
            return Intent(
                target="github-to-mcp",
                action="scan_repositories",
                parameters={"query": "mcp server crypto", "limit": 10}
            )
        
        # Example strategy: if analyzing, we use local ast tool
        if "analyze" in current_goal.lower() and "file_path" in self.context_history[-1]:
            return Intent(
                target="universal-crypto-mcp",
                action="audit_contract",
                parameters={"file_path": self.context_history[-1]["file_path"]}
            )

        # Default fallback intent
        return Intent(
            target="lyra-system",
            action="wait",
            parameters={"reason": "requires further instructions"}
        )

    def process_task(self, task_type: str, payload: Dict[str, Any]) -> Dict[str, Any]:
        """
        Replaces 'AnalysisWorker.process_task' by returning an Intent rather than execution.
        """
        self.context_history.append(payload)
        intent = self.decide_next_action(task_type)
        return intent.to_dict()

# Example usage/validation during tests
if __name__ == "__main__":
    agent = IntentAgent(context_history=[{"file_path": "./src/core"}])
    result = agent.process_task("analyze system", {"priority": "high"})
    print(json.dumps(result, indent=2))
