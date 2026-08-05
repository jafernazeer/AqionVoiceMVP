"""
AqionOps Supervisor Agent — Central coordinator for the 8-week MVP.

Responsibilities:
  - Break the implementation plan into executable tasks
  - Assign tasks to specialist agents
  - Enforce dependency order
  - Request human approval only for credentials, billing, legal, production
  - Produce status reports with blockers, next actions, and owners
"""
from agents.base import BaseAgent, HandoffReport
from typing import Optional


# ─── Task dependency graph (simplified for MVP) ───────────────────────────────
WEEK_TASKS = {
    1: [
        {"id": "1.1", "name": "Environment registry", "agent": "CredentialBrokerAgent",
         "depends_on": [], "human_required": False},
        {"id": "1.2", "name": "Supabase CRM schema", "agent": "SupabaseCRMAgent",
         "depends_on": ["1.1"], "human_required": False},
        {"id": "1.3", "name": "AWS UAE S3 setup", "agent": "CloudInfraAgent",
         "depends_on": ["1.1"], "human_required": True},
        {"id": "1.4", "name": "Vercel project setup", "agent": "CredentialBrokerAgent",
         "depends_on": [], "human_required": True},
    ],
    2: [
        {"id": "2.1", "name": "Retell voice config", "agent": "RetellVoiceAgent",
         "depends_on": ["1.1"], "human_required": True},
        {"id": "2.2", "name": "Deepgram STT config", "agent": "SpeechQualityAgent",
         "depends_on": ["1.1"], "human_required": False},
        {"id": "2.3", "name": "ElevenLabs TTS config", "agent": "SpeechQualityAgent",
         "depends_on": ["1.1"], "human_required": True},
        {"id": "2.4", "name": "SIP + IVR test", "agent": "RetellVoiceAgent",
         "depends_on": ["2.1"], "human_required": False},
    ],
    3: [
        {"id": "3.1", "name": "Webhook ingestion layer", "agent": "SupabaseCRMAgent",
         "depends_on": ["1.2", "2.1"], "human_required": False},
        {"id": "3.2", "name": "Jais vertical prompts", "agent": "SpeechQualityAgent",
         "depends_on": ["1.1"], "human_required": True},
        {"id": "3.3", "name": "20-call quality test", "agent": "SpeechQualityAgent",
         "depends_on": ["2.2", "2.3", "3.2"], "human_required": True},
    ],
    4: [
        {"id": "4.1", "name": "Live CRM dashboard", "agent": "BuildWebAppsAgent",
         "depends_on": ["1.2", "3.1"], "human_required": False},
        {"id": "4.2", "name": "Security review: CRM", "agent": "SecurityAgent",
         "depends_on": ["4.1"], "human_required": True},
    ],
    5: [
        {"id": "5.1", "name": "WhatsApp provider setup", "agent": "WhatsAppAgent",
         "depends_on": ["1.1"], "human_required": True},
        {"id": "5.2", "name": "WhatsApp templates", "agent": "WhatsAppAgent",
         "depends_on": ["5.1"], "human_required": True},
        {"id": "5.3", "name": "n8n workflow builds", "agent": "WorkflowAgent",
         "depends_on": ["3.1", "5.1"], "human_required": False},
    ],
    6: [
        {"id": "6.1", "name": "Scheduling integration", "agent": "WorkflowAgent",
         "depends_on": ["5.3"], "human_required": False},
        {"id": "6.2", "name": "Cost baseline", "agent": "ObservabilityAgent",
         "depends_on": ["1.3"], "human_required": False},
    ],
    7: [
        {"id": "7.1", "name": "Industry templates", "agent": "SpeechQualityAgent",
         "depends_on": ["3.2", "4.1", "5.3"], "human_required": True},
        {"id": "7.2", "name": "Security scan", "agent": "SecurityAgent",
         "depends_on": ["5.3", "4.1"], "human_required": True},
        {"id": "7.3", "name": "Observability drill", "agent": "ObservabilityAgent",
         "depends_on": ["7.2"], "human_required": False},
    ],
    8: [
        {"id": "8.1", "name": "End-to-end UAT", "agent": "PilotLaunchAgent",
         "depends_on": ["7.1", "7.2", "7.3"], "human_required": True},
        {"id": "8.2", "name": "Investor demo tenant", "agent": "PilotLaunchAgent",
         "depends_on": ["8.1"], "human_required": False},
        {"id": "8.3", "name": "Go-live approval", "agent": "Supervisor",
         "depends_on": ["8.1", "8.2"], "human_required": True},
    ],
}


class SupervisorAgent(BaseAgent):

    @property
    def name(self) -> str:
        return "AqionOps Supervisor Agent"

    @property
    def system_prompt(self) -> str:
        return (
            "You are the implementation coordinator for AqionVox MVP. "
            "Break the 8-week plan into executable tasks, assign each task to the "
            "correct specialist agent, enforce dependency order, request human "
            "approval only for credentials, billing, legal, production cutover, "
            "and tone approval, and produce daily status with blockers, next "
            "actions, and owner."
        )

    def get_week_tasks(self, week: int) -> list[dict]:
        """Return tasks for a given week."""
        return WEEK_TASKS.get(week, [])

    def get_ready_tasks(self, week: int, completed: set[str]) -> list[dict]:
        """Return tasks whose dependencies are all met."""
        tasks = self.get_week_tasks(week)
        return [
            t for t in tasks
            if t["id"] not in completed
            and all(dep in completed for dep in t["depends_on"])
        ]

    def generate_status_report(
        self,
        current_week: int,
        completed: set[str],
        in_progress: set[str],
        blocked: dict[str, str],
    ) -> str:
        """Generate a human-readable status report."""
        lines = [
            f"═══ AqionVox MVP — Week {current_week} Status ═══",
            f"Completed: {len(completed)} tasks",
            f"In Progress: {len(in_progress)} tasks",
            f"Blocked: {len(blocked)} tasks",
            "",
        ]

        if in_progress:
            lines.append("▶ IN PROGRESS:")
            for tid in sorted(in_progress):
                lines.append(f"  • {tid}")

        if blocked:
            lines.append("\n🚫 BLOCKED:")
            for tid, reason in sorted(blocked.items()):
                lines.append(f"  • {tid}: {reason}")

        ready = self.get_ready_tasks(current_week, completed)
        if ready:
            lines.append("\n✅ READY TO START:")
            for t in ready:
                human = " [NEEDS HUMAN]" if t["human_required"] else ""
                lines.append(f"  • {t['id']} — {t['name']} → {t['agent']}{human}")

        return "\n".join(lines)

    async def execute(self, **kwargs) -> HandoffReport:
        """
        Default execution: generate Week 1 readiness report.
        In production, this would be called by a durable workflow scheduler.
        """
        week = kwargs.get("week", 1)
        completed = kwargs.get("completed", set())

        ready = self.get_ready_tasks(week, completed)
        report = self.generate_status_report(
            current_week=week,
            completed=completed,
            in_progress=set(),
            blocked={},
        )

        return HandoffReport(
            task=f"Week {week} planning and task routing",
            owner=self.name,
            actions_completed=[
                f"Generated Week {week} task plan",
                f"Identified {len(ready)} ready tasks",
            ],
            artifacts_created=["status_report"],
            next_agent=ready[0]["agent"] if ready else "None — waiting for dependencies",
            human_approval_needed="Weekly priority confirmation",
        )
