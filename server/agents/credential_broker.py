"""
Credential Broker Agent — Environment variable registry and validation.

Responsibilities:
  - Maintain the credential registry for AqionVox
  - Define env var names, scope, rotation policy, storage location
  - Validate that required credentials exist before handing off to build agents
  - NEVER expose secret values
"""
import os
from agents.base import BaseAgent, HandoffReport


# ─── Credential Registry ──────────────────────────────────────────────────────
# Each entry: (env_var_name, description, required_for, is_secret)
CREDENTIAL_REGISTRY = [
    # LLM
    ("CORE42_API_KEY",              "Core42 Compass API key",        "LLM",          True),
    ("CORE42_BASE_URL",             "Core42 endpoint URL",           "LLM",          False),
    ("LLM_MODEL_NAME",             "LLM model identifier",          "LLM",          False),

    # Voice — Retell
    ("RETELL_API_KEY",             "Retell API key",                "Voice",         True),
    ("RETELL_AGENT_ID",            "Retell agent ID",               "Voice",         False),
    ("RETELL_WEBHOOK_SECRET",      "Retell webhook HMAC secret",    "Voice",         True),

    # STT — Deepgram
    ("DEEPGRAM_API_KEY",           "Deepgram API key",              "STT",           True),

    # TTS — ElevenLabs
    ("ELEVENLABS_API_KEY",         "ElevenLabs API key",            "TTS",           True),
    ("ELEVENLABS_VOICE_ID_DEFAULT","Default Gulf Arabic voice",     "TTS",           False),

    # CRM — Supabase
    ("SUPABASE_URL",               "Supabase project URL",          "CRM",           False),
    ("SUPABASE_ANON_KEY",          "Supabase anon key",             "CRM",           True),
    ("SUPABASE_SERVICE_ROLE_KEY",  "Supabase service role key",     "CRM",           True),

    # Storage — AWS
    ("AWS_REGION",                 "AWS region (UAE)",              "Storage",        False),
    ("AWS_RECORDINGS_BUCKET",      "S3 bucket for recordings",     "Storage",        False),
    ("AWS_ACCESS_KEY_ID",          "AWS access key",               "Storage",        True),
    ("AWS_SECRET_ACCESS_KEY",      "AWS secret key",               "Storage",        True),

    # WhatsApp — Unifonic
    ("UNIFONIC_API_KEY",           "Unifonic API key",              "WhatsApp",      True),
    ("UNIFONIC_SENDER_ID",         "Unifonic sender ID",            "WhatsApp",      False),

    # Automation — n8n
    ("N8N_BASE_URL",               "n8n instance URL",              "Automation",    False),
    ("N8N_WEBHOOK_SECRET",         "n8n webhook HMAC secret",       "Automation",    True),

    # Security
    ("WEBHOOK_SIGNING_SECRET",     "App-level webhook signing",     "Security",      True),
]


class CredentialBrokerAgent(BaseAgent):

    @property
    def name(self) -> str:
        return "Credential Broker Agent"

    @property
    def system_prompt(self) -> str:
        return (
            "Maintain the credential registry for AqionVox. For each integration, "
            "define env var names, scope, rotation policy, storage location, owner, "
            "and required environments. Never expose secret values. Validate that "
            "required credentials exist before handing off to build agents."
        )

    def validate_for_service(self, service: str) -> tuple[list[str], list[str]]:
        """Check which env vars for a given service are present vs missing."""
        entries = [e for e in CREDENTIAL_REGISTRY if e[2] == service]
        required = [e[0] for e in entries]
        return self.check_env_vars(required)

    def get_full_status(self) -> dict[str, dict]:
        """Return status of all credentials grouped by service (never reveals values)."""
        services: dict[str, dict] = {}
        for var_name, desc, service, is_secret in CREDENTIAL_REGISTRY:
            if service not in services:
                services[service] = {"ready": [], "missing": []}
            is_set = bool(os.environ.get(var_name))
            bucket = "ready" if is_set else "missing"
            services[service][bucket].append(var_name)
        return services

    async def execute(self, **kwargs) -> HandoffReport:
        """Validate all credentials and report readiness."""
        status = self.get_full_status()

        all_ready = []
        all_missing = []
        for service, data in status.items():
            all_ready.extend(data["ready"])
            all_missing.extend(data["missing"])

        actions = [f"Validated {len(CREDENTIAL_REGISTRY)} credential entries"]
        risks = []
        if all_missing:
            risks.append(
                f"{len(all_missing)} env vars missing: {', '.join(all_missing[:5])}"
                + ("..." if len(all_missing) > 5 else "")
            )

        return HandoffReport(
            task="Credential registry validation",
            owner=self.name,
            inputs_received=["server/.env.example"],
            actions_completed=actions,
            artifacts_created=["server/.env.example"],
            env_vars_required=all_missing,
            risks_blockers=risks,
            next_agent="Account Onboarding Agent" if all_missing else "Cloud Infrastructure Agent",
            human_approval_needed="Paste/store secrets in approved vault" if all_missing else "None",
        )
