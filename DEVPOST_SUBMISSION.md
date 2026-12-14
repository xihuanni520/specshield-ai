# Codegeist 2026 Devpost Submission Package — SpecShield AI

## App Identity & Live Deployment Proof
- **App Name**: `SpecShield AI`
- **Atlassian Forge App ID**: `ari:cloud:ecosystem::app/f7364cd2-e994-4f80-98df-804e324769ec`
- **Developer Space**: `BountyForge Studio`
- **Runtime & Security**: `nodejs24.x` (`arm64`), **Runs on Atlassian** eligible (zero external data egress, zero third-party API keys, 100% Atlassian-hosted Forge + `@forge/kvs`)
- **Live Tested Cloud Site**: `https://yufengchen521.atlassian.net` (Project `MED`: *MedTech Cardiac Pump — ISO 13485*)
- **Public GitHub Repository**: `https://github.com/xihuanni520/specshield-ai`
- **Live Public YouTube Demo Video (4m 12s, 1080p HD)**: `https://www.youtube.com/watch?v=RQh03aSy4Ws` (`https://youtu.be/RQh03aSy4Ws`)
- **Production Distribution Status**: `Sharing with anyone` (deployed `Dec 14, 2026 09:53:38 UTC`)
- **Official 1-Click Judge Installation Link (Jira)**:
  `https://developer.atlassian.com/console/install/f7364cd2-e994-4f80-98df-804e324769ec?signature=AYABeKh9j%2BEGrJaWsTCrWA3rYZcAAAADAAdhd3Mta21zAEthcm46YXdzOmttczp1cy13ZXN0LTI6NzA5NTg3ODM1MjQzOmtleS83MDVlZDY3MC1mNTdjLTQxYjUtOWY5Yi1lM2YyZGNjMTQ2ZTcAuAECAQB4CxqLTo9l4lqXuFjNim1xJM%2Bp%2F3TVP9xHS2BrU5DRRucBQngXY5V0CwojUcAeoto7SAAAAH4wfAYJKoZIhvcNAQcGoG8wbQIBADBoBgkqhkiG9w0BBwEwHgYJYIZIAWUDBAEuMBEEDJ5lKbiwnfjxZjtB3AIBEIA7n%2FFg8Weow1WQ%2BT1Uq%2F8vvLhExmL5U4HNfpx2Eph4TO%2B%2FpGcIGKL%2BYBzf1vkmBdZllJwsr4MgMZgNcXcAB2F3cy1rbXMAS2Fybjphd3M6a21zOmV1LXdlc3QtMTo3MDk1ODc4MzUyNDM6a2V5LzQ2MzBjZTZiLTAwYzMtNGRlMi04NzdiLTYyN2UyMDYwZTVjYwC4AQICAHi9bVMAkme4qVQX1fQHo6ePw3H40A7cGfz7yrmSfBWMXgG2cQqV4kPOoYt%2FQhoZOepMAAAAfjB8BgkqhkiG9w0BBwagbzBtAgEAMGgGCSqGSIb3DQEHATAeBglghkgBZQMEAS4wEQQMlXtzu%2B6smegUbSd8AgEQgDvnLJgMfUKpgg5PHQ0ArEqZsoOh68z9ZzD4WKha0bpg3BHUJxgPXZVm4x24SnA81L%2BbHs8E1YD8sqhZUQAHYXdzLWttcwBLYXJuOmF3czprbXM6dXMtZWFzdC0xOjcwOTU4NzgzNTI0MzprZXkvNmMxMjBiYTAtNGNkNS00OTg1LWI4MmUtNDBhMDQ5NTJjYzU3ALgBAgIAeDYASx0XCjkny4iLV6vz%2BKtEGSGT6kdt0QRpkn6D%2FlVEAVl8qCWOfghbrBLAfV9i8EAAAAB%2BMHwGCSqGSIb3DQEHBqBvMG0CAQAwaAYJKoZIhvcNAQcBMB4GCWCGSAFlAwQBLjARBAxg7%2F3Er4RVMENrNNMCARCAOxn5%2FQxEYcy%2Fp3yoVURLqN5OCmPGFjnlTAXiYZ5CCRZLWeNjU67OTlvLAlFNbhO7yyQH8w3cz%2BkTdxAlAgAAAAAMAAAQAAAAAAAAAAAAAAAAAFSrq%2F9Xc9ctTdNhHpneQ6z%2F%2F%2F%2F%2FAAAAAQAAAAAAAAAAAAAAAQAAADJpbputinxPy1G%2FX0AnC8FKKDNi4YimQWHqbQ052QAc5kkh3B8vUxIYtREJYqKI%2Bfwje6zweSJ%2FXslMTRW%2FJmYKoiQ%3D&product=jira`

---

## Tagline
Context-aware compliance, spec-drift, and release-confidence guardian for regulated teams — natively inside Jira, Rovo Agent, and Atlassian MCP.

## Track & Bonus Prizes Targeted (3 Prize Pools Simultaneously!)
- **Primary Category**: **Apps for Specialized Industries** (\$15,000 / \$8,000 / \$5,000) — MedTech ISO 13485 / IEC 62304, FinTech SOC 2 / PCI-DSS, Automotive ISO 26262 / ASIL
- **Bonus Prize #1 — Best Agents** (6 × \$1,500): `rovo:agent` (`SpecShield Compliance Auditor`) + 4 typed Forge `action` modules
- **Bonus Prize #2 — Best App with Atlassian MCP** (6 × \$1,500): `rovo:mcp` (`SpecShield Compliance MCP`) exposing all 4 compliance tools over Atlassian's Model Context Protocol

---

## Inspiration
In regulated industries (medical devices, financial infrastructure, automotive/safety-critical robotics), shipping software without up-to-date context is not just a bug — it is a compliance violation or patient/customer safety hazard. Teams track requirements in Confluence, execution in Jira, and code in Git, yet silent **spec drift**, missing verification evidence, unresolved upstream blockers, and **separation-of-duties (SoD)** violations routinely slip past manual release sign-offs. Worse, regulated teams cannot send sensitive clinical or financial tickets to external third-party LLM APIs due to strict data-residency rules.

## What It Does
**SpecShield AI** runs **100% natively on Atlassian Forge (`Runs on Atlassian` eligible)** with zero external data egress and deterministic, regulator-auditable scoring:

1. **Live Jira Issue Panel (`jira:issuePanel`)**:
   - Computes a transparent **0–100 Release Confidence Score** and **SHIP / CONDITIONAL / BLOCK** gate across 5 weighted compliance checks:
     1. *Linked Regulatory / Technical Specification* (25 pts, CRITICAL)
     2. *Zero Unresolved Blocker Chain* (20 pts, CRITICAL — locale-agnostic across EN/ZH/multi-language Jira sites)
     3. *Verification, Test & Risk Mitigation Evidence* (20 pts, HIGH)
     4. *Separation of Duties — Independent QA / Peer Review* (20 pts, HIGH)
     5. *Context Freshness & Subtask Closure — Anti-Drift SLA* (15 pts, MEDIUM)
   - **1-Click `Create Remediation Task`**: Automatically resolves the project's localized standard issue type (`Task` / `任务` / etc.), creates a structured remediation issue documenting the exact failing gate, and links it as an upstream blocker.
   - **Immutable Audit Attestation (`@forge/kvs`)**: Records timestamped, actor-attributed release attestations inside Forge Key-Value Storage for FDA / SOC 2 audit trails.
2. **Executive Jira Project Compliance Hub (`jira:projectPage`)**:
   - Scans active project issues in real time to compute aggregate Release Gate Verdict, Average Confidence Score, `SHIP / CONDITIONAL / BLOCK` distribution, **Spec Traceability Coverage %**, and a worst-first **Priority Risk & Spec-Drift Queue**.
   - Supports instant hot-switching between **ISO 13485 (MedTech)**, **SOC 2 / PCI-DSS (FinTech)**, and **ISO 26262 (Automotive ASIL)** rule packs persisted per project in Forge KVS.
3. **Rovo Compliance Auditor Agent (`rovo:agent`)**:
   - Enables engineers and QA leads to ask `@SpecShield Compliance Auditor` directly in Rovo Chat *"Audit release readiness for MED under ISO 13485"* or *"Detect spec drift on MED-2 and create a remediation task."*
4. **Atlassian MCP Server (`rovo:mcp`)**:
   - Exposes `audit-issue-context`, `audit-project-readiness`, `detect-spec-drift`, and `create-remediation-subtask` natively through Atlassian's Model Context Protocol so external AI coding agents (Cursor, Claude Code, Antigravity, VS Code) can query live Jira release gates before opening a PR.

## How We Built It & Multi-Locale Engineering Challenges Overcome
- **100% Native UI Kit 2 (`@forge/react` + `@forge/bridge`)** paired with `nodejs24.x` (`arm64`) serverless resolvers and shared action handlers powering Jira UI, Rovo Agent, and MCP from a single deterministic compliance engine (`src/engine/complianceEngine.js`).
- **Real-World Localization Discovery**: During live cloud testing on a Chinese-locale Jira Cloud site (`yufengchen521.atlassian.net`), we discovered hardcoded `'Task'` issue types and English-only `'blocks'` link checks break on international Jira deployments. We upgraded the resolver to dynamically inspect `/rest/api/3/issue/createmeta/{projectKey}/issuetypes` by ID and parse localized blocker link types — making SpecShield AI globally resilient out of the box.

---

## 3.5-Minute Demo Video Recording Guide (Record Directly on `https://yufengchen521.atlassian.net`!)
*(Rule check: Codegeist requires video <= 5 minutes uploaded to YouTube/Vimeo/Loom)*

- **0:00–0:35 — Problem & Architecture**: Show `MED` project (*MedTech Cardiac Pump — ISO 13485*). Explain why regulated engineering teams need zero-egress, deterministic compliance gating inside Jira + Rovo + MCP.
- **0:35–1:15 — Live Compliant Issue (`MED-1`, 100/100 `SHIP`)**: Open `https://yufengchen521.atlassian.net/browse/MED-1` → open **SpecShield AI — Release Confidence** panel → show **100/100 `SHIP`** (`5/5 Gates`: Confluence SRS linked, 0 blockers, 7 IEC 62304 verification signals, independent QA sign-off, 0.0d freshness).
- **1:15–2:15 — Live Blocked Issue + 1-Click Remediation & KVS Attestation (`MED-2`, 15/100 `BLOCK`)**: Open `https://yufengchen521.atlassian.net/browse/MED-2` → show **15/100 `BLOCK`** (`Blocked by MED-4`, missing Confluence spec, missing V&V evidence, missing independent QA) → switch rule pack dropdown (`ISO 13485` → `SOC 2` → `ISO 26262`) → click **`Record Audit Attestation`** (persisted in `@forge/kvs`) → click **`Create Remediation Task`** (creates linked blocking Jira task automatically and updates blocker graph!).
- **2:15–2:55 — Executive Project Dashboard (`SpecShield Compliance Hub`)**: Click left sidebar **SpecShield Compliance Hub** → show aggregate Release Gate, Traceability Coverage %, and worst-first Priority Risk Queue across `MED-1..MED-6`.
- **2:55–3:30 — Rovo Agent (`rovo:agent`) + Atlassian MCP (`rovo:mcp`) + Runs on Atlassian**: Show `manifest.yml` declaring `rovo:agent`, `rovo:mcp`, and shared `action` handlers + Forge CLI deployment confirming **`Runs on Atlassian` eligibility** (zero data egress).

---

## Pre-Submission Checklist (Before Dec 22, 2026 12:00 PM PST)
- [x] Registered Forge app (`ari:cloud:ecosystem::app/f7364cd2-e994-4f80-98df-804e324769ec`) & passed `forge lint` (0 errors, 0 warnings)
- [x] Deployed to Atlassian Cloud (`development` + `production`, `Runs on Atlassian` eligible)
- [x] Installed & end-to-end verified on live Jira Cloud site (`https://yufengchen521.atlassian.net`) with 0 UI/runtime/console errors
- [x] Enable **Distribution → Sharing** in Atlassian Developer Console to copy the **1-click Judge Install Link**
- [x] Record 1080p HD voiced demo video (`4m 11s`, `11.28 MB` -> `SpecShield_AI_Codegeist2026_Demo.mp4`) & push public GitHub repo (`https://github.com/xihuanni520/specshield-ai`)
- [ ] Upload `SpecShield_AI_Codegeist2026_Demo.mp4` to YouTube/Vimeo/Loom & paste links into `https://codegeist2026.devpost.com` (Primary Track: *Apps for Specialized Industries* + Bonus Tracks: *Best Agents* & *Best App with Atlassian MCP*)
