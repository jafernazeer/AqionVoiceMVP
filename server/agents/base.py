"""
AqionVox Agent Framework — Base Agent with Standardized Handoff Protocol.

Every specialist agent inherits from BaseAgent and implements:
  - execute(): the core task logic
  - handoff(): structured output for the next agent

Handoff format matches the 8-week plan's protocol exactly.
"""
import os
import json
from datetime import datetime, timezone
from abc import ABC, abstractmethod
from dataclasses import dataclass, field, asdict
from typing import Optional


@dataclass
class HandoffReport:
    """Standardized handoff between agents — never contains secret values."""
    task: str
    owner: str
    inputs_received: list[str] = field(default_factory=list)
    actions_completed: list[str] = field(default_factory=list)
    artifacts_created: list[str] = field(default_factory=list)
    env_vars_required: list[str] = field(default_factory=list)
    tests_run: list[str] = field(default_factory=list)
    risks_blockers: list[str] = field(default_factory=list)
    next_agent: str = ""
    human_approval_needed: str = "None"
    timestamp: str = field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

    def to_json(self) -> str:
        return json.dumps(asdict(self), indent=2)

    def to_text(self) -> str:
        lines = [
            f"TASK: {self.task}",
            f"OWNER: {self.owner}",
            f"INPUTS RECEIVED: {', '.join(self.inputs_received) or 'None'}",
            f"ACTIONS COMPLETED: {', '.join(self.actions_completed) or 'None'}",
            f"ARTIFACTS CREATED: {', '.join(self.artifacts_created) or 'None'}",
            f"ENV VARS REQUIRED: {', '.join(self.env_vars_required) or 'None'}",
            f"TESTS RUN: {', '.join(self.tests_run) or 'None'}",
            f"RISKS / BLOCKERS: {', '.join(self.risks_blockers) or 'None'}",
            f"NEXT AGENT: {self.next_agent or 'None'}",
            f"HUMAN APPROVAL NEEDED: {self.human_approval_needed}",
        ]
        return "\n".join(lines)


class BaseAgent(ABC):
    """
    Base class for all AqionVox specialist agents.

    Subclasses must implement:
      - name: str property
      - system_prompt: str property
      - execute(**kwargs) -> HandoffReport
    """

    @property
    @abstractmethod
    def name(self) -> str:
        """Human-readable agent name (e.g. 'Cloud Infrastructure Agent')."""
        ...

    @property
    @abstractmethod
    def system_prompt(self) -> str:
        """The agent's system prompt from the 8-week plan."""
        ...

    @abstractmethod
    async def execute(self, **kwargs) -> HandoffReport:
        """Run the agent's task and return a structured handoff."""
        ...

    def check_env_vars(self, required: list[str]) -> tuple[list[str], list[str]]:
        """
        Check which required env vars are set vs missing.
        Returns (present, missing) — never reveals values.
        """
        present = [v for v in required if os.environ.get(v)]
        missing = [v for v in required if not os.environ.get(v)]
        return present, missing

    def log(self, message: str):
        """Structured agent log line."""
        ts = datetime.now(timezone.utc).strftime("%H:%M:%S")
        print(f"[{ts}] [{self.name}] {message}")
