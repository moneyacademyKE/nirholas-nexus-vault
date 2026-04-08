"""
Lyra Intelligence Engine - Core orchestration module

A scalable intelligence infrastructure for analyzing massive codebases.
Designed for cloud-scale processing with enterprise-grade scalability.
Following Rich Hickey's principles: De-complecting, values over places.
"""

import asyncio
import logging
from dataclasses import dataclass, field
from typing import Dict, List, Optional, Any, Set
from enum import Enum
from pathlib import Path
import json
import time

logger = logging.getLogger(__name__)


class AnalysisScope(Enum):
    """Defines the scope of analysis operations."""
    FILE = "file"
    DIRECTORY = "directory"
    REPOSITORY = "repository"
    MULTI_REPO = "multi_repo"
    ORGANIZATION = "organization"


class ProcessingMode(Enum):
    """Processing modes for different resource scenarios."""
    LOCAL = "local"           # Single machine, limited resources
    DISTRIBUTED = "distributed"  # Multiple workers, moderate scale
    CLOUD_MASSIVE = "cloud_massive"  # Full cloud scale, parallel everything


from .dispatch import IntentDispatcherBridge

@dataclass(frozen=True)
class EngineConfig:
    """Configuration for the intelligence engine. Immutable value."""
    name: str = "lyra-intel"
    version: str = "0.2.0-decomplected"
    
    # Target configuration
    target_repos: List[str] = field(default_factory=list)
    output_dir: Path = field(default_factory=lambda: Path("./output"))

@dataclass(frozen=True)
class AnalysisResult:
    """Result from an analysis operation. Immutable value."""
    id: str
    success: bool
    intents_dispatched: int
    duration_seconds: float = 0.0

@dataclass(frozen=True)
class Codebase:
    """Represents a codebase snapshot as a value."""
    path: str
    intents: List[Dict[str, Any]] = field(default_factory=list)

async def generate_pipeline_intents(repo_path: str) -> List[Dict[str, Any]]:
    """
    Pure data-driven intent generation for the analysis pipeline.
    Strategy: De-complect 'Collection' from 'Analysis'.
    """
    return [
        {
            "target": "github-to-mcp",
            "action": "list_files",
            "parameters": {"path": repo_path}
        },
        {
            "target": "universal-crypto-mcp",
            "action": "audit_contract",
            "parameters": {"path": repo_path}
        }
    ]

class LyraIntelEngine:
    """
    Thin Intelligence Engine.
    Orchestrates Strategy by emitting Intents to the Tactical layer.
    """
    
    def __init__(self, config: Optional[EngineConfig] = None):
        self.config = config or EngineConfig()
        self.bridge = IntentDispatcherBridge()
        
    async def analyze_repository(self, repo_path: str) -> AnalysisResult:
        """
        Orchestrate analysis by dispatching Intents.
        """
        logger.info(f"Orchestrating strategy for {repo_path}")
        start_time = time.time()
        
        # 1. Generate Strategic Intents
        intents = await generate_pipeline_intents(repo_path)
        
        # 2. Dispatch via Bridge (Tactical Execution)
        for intent in intents:
            self.bridge.dispatch(intent)
            
        return AnalysisResult(
            id=str(uuid.uuid4()),
            success=True,
            intents_dispatched=len(intents),
            duration_seconds=time.time() - start_time
        )


# Convenience function for quick analysis
async def analyze(repo_path: str, mode: ProcessingMode = ProcessingMode.LOCAL) -> AnalysisResult:
    """Quick analysis of a single repository."""
    config = EngineConfig(mode=mode)
    engine = LyraIntelEngine(config)
    return await engine.analyze_repository(repo_path)
