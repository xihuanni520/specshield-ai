# SpecShield AI — Compliance, Spec-Drift & Release-Confidence Guardian

> **Atlassian Codegeist 2026 Submission** · **Runs on Atlassian Eligible** · **100% Native Forge (`nodejs24.x` / `arm64`)** · **Zero External Data Egress**

[![Runs on Atlassian](https://img.shields.io/badge/Runs%20on-Atlassian%20Forge-0052CC?style=for-the-badge&logo=atlassian)](https://go.atlassian.com/runs-on-atlassian)
[![Node.js 24](https://img.shields.io/badge/Runtime-nodejs24.x%20arm64-339933?style=for-the-badge&logo=nodedotjs)](https://developer.atlassian.com/platform/forge/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](LICENSE)

## Tracks Targeted
- **Primary Category**: **Apps for Specialized Industries** — MedTech (`ISO 13485 / IEC 62304`), FinTech (`SOC 2 Type II / PCI-DSS`), Automotive & Safety-Critical (`ISO 26262 / ASIL`)
- **Bonus Track #1 — Best Agents**: `rovo:agent` (`SpecShield Compliance Auditor`) + 4 typed Forge `action` modules
- **Bonus Track #2 — Best App with Atlassian MCP**: `rovo:mcp` (`SpecShield Compliance MCP`) exposing all 4 compliance & remediation tools over Atlassian's Model Context Protocol

---

## Demo Video & One-Click Judge Installation (Jira Cloud — Production `v2.0.0`)

- **HD Demo Video (YouTube, 4m 12s)**: [Watch SpecShield AI Codegeist 2026 Demo on YouTube](https://www.youtube.com/watch?v=RQh03aSy4Ws) (`https://youtu.be/RQh03aSy4Ws`)
- **Atlassian Forge App ID**: `ari:cloud:ecosystem::app/f7364cd2-e994-4f80-98df-804e324769ec`
- **Distribution Status**: `Sharing with anyone` (**Runs on Atlassian** eligible — zero external API keys, zero data egress)
- **Install on Jira Cloud**: [Click here to install SpecShield AI on any Jira Cloud site](https://developer.atlassian.com/console/install/f7364cd2-e994-4f80-98df-804e324769ec?signature=AYABeKh9j%2BEGrJaWsTCrWA3rYZcAAAADAAdhd3Mta21zAEthcm46YXdzOmttczp1cy13ZXN0LTI6NzA5NTg3ODM1MjQzOmtleS83MDVlZDY3MC1mNTdjLTQxYjUtOWY5Yi1lM2YyZGNjMTQ2ZTcAuAECAQB4CxqLTo9l4lqXuFjNim1xJM%2Bp%2F3TVP9xHS2BrU5DRRucBQngXY5V0CwojUcAeoto7SAAAAH4wfAYJKoZIhvcNAQcGoG8wbQIBADBoBgkqhkiG9w0BBwEwHgYJYIZIAWUDBAEuMBEEDJ5lKbiwnfjxZjtB3AIBEIA7n%2FFg8Weow1WQ%2BT1Uq%2F8vvLhExmL5U4HNfpx2Eph4TO%2B%2FpGcIGKL%2BYBzf1vkmBdZllJwsr4MgMZgNcXcAB2F3cy1rbXMAS2Fybjphd3M6a21zOmV1LXdlc3QtMTo3MDk1ODc4MzUyNDM6a2V5LzQ2MzBjZTZiLTAwYzMtNGRlMi04NzdiLTYyN2UyMDYwZTVjYwC4AQICAHi9bVMAkme4qVQX1fQHo6ePw3H40A7cGfz7yrmSfBWMXgG2cQqV4kPOoYt%2FQhoZOepMAAAAfjB8BgkqhkiG9w0BBwagbzBtAgEAMGgGCSqGSIb3DQEHATAeBglghkgBZQMEAS4wEQQMlXtzu%2B6smegUbSd8AgEQgDvnLJgMfUKpgg5PHQ0ArEqZsoOh68z9ZzD4WKha0bpg3BHUJxgPXZVm4x24SnA81L%2BbHs8E1YD8sqhZUQAHYXdzLWttcwBLYXJuOmF3czprbXM6dXMtZWFzdC0xOjcwOTU4NzgzNTI0MzprZXkvNmMxMjBiYTAtNGNkNS00OTg1LWI4MmUtNDBhMDQ5NTJjYzU3ALgBAgIAeDYASx0XCjkny4iLV6vz%2BKtEGSGT6kdt0QRpkn6D%2FlVEAVl8qCWOfghbrBLAfV9i8EAAAAB%2BMHwGCSqGSIb3DQEHBqBvMG0CAQAwaAYJKoZIhvcNAQcBMB4GCWCGSAFlAwQBLjARBAxg7%2F3Er4RVMENrNNMCARCAOxn5%2FQxEYcy%2Fp3yoVURLqN5OCmPGFjnlTAXiYZ5CCRZLWeNjU67OTlvLAlFNbhO7yyQH8w3cz%2BkTdxAlAgAAAAAMAAAQAAAAAAAAAAAAAAAAAFSrq%2F9Xc9ctTdNhHpneQ6z%2F%2F%2F%2F%2FAAAAAQAAAAAAAAAAAAAAAQAAADJpbputinxPy1G%2FX0AnC8FKKDNi4YimQWHqbQ052QAc5kkh3B8vUxIYtREJYqKI%2Bfwje6zweSJ%2FXslMTRW%2FJmYKoiQ%3D&product=jira)

---

## Why SpecShield AI?

Regulated engineering teams (medical devices, financial infrastructure, automotive/robotics) face a brutal gap: specifications live in Confluence, execution happens in Jira, and code ships in Git — yet silent **spec drift**, missing V&V evidence, unresolved upstream blockers, and **separation-of-duties (SoD)** failures routinely slip past manual release sign-offs. Because of strict data-residency rules, regulated teams also **cannot send clinical or financial Jira tickets to external third-party LLM APIs**.

**SpecShield AI** solves this with a deterministic, regulator-auditable compliance engine hosted **100% inside Atlassian Forge**:

### 5 Weighted Compliance Gates (0–100 Release Confidence Score)

| Gate | Weight | Severity | What SpecShield AI Verifies |
| :--- | :---: | :---: | :--- |
| **1. Linked Regulatory / Technical Specification** | `25 pts` | `CRITICAL` | Governing Confluence SOP / DHF / SRS remote link or URL traceability |
| **2. Zero Unresolved Blocker Chain** | `20 pts` | `CRITICAL` | Locale-agnostic upstream `Blocks` dependency graph inspection (EN/ZH/multi-locale) |
| **3. Verification, Test & Risk Evidence** | `20 pts` | `HIGH` | Industry-specific V&V signals (`risk`, `hazard`, `DHF`, `FMEA`, `HIL`, `rollback`, etc.) + completed subtasks |
| **4. Separation of Duties (Independent QA)** | `20 pts` | `HIGH` | Documented reviewer/QA sign-off strictly distinct from the issue assignee |
| **5. Context Freshness & Subtask Closure** | `15 pts` | `MEDIUM` | Anti-drift update SLA (`10–21d` per profile) and zero lingering open subtasks |

- **Verdicts**: `SHIP` (passes threshold & 0 CRITICAL failures), `CONDITIONAL` (passes conditional threshold & 0 CRITICAL failures), `BLOCK` (below threshold or any CRITICAL failure).

---

## Key Modules (`manifest.yml`)

1. **Jira Issue Panel (`jira:issuePanel`)** — Live `0–100` Release Confidence Score, gate-by-gate evidence breakdown, instant 3-industry rule-pack switching (`ISO 13485` / `SOC 2` / `ISO 26262`), **1-Click `Create Remediation Task`** (auto-detects localized Jira issue type IDs and links the new remediation issue as a blocker), and **Immutable Audit Attestation** stored in `@forge/kvs`.
2. **Executive Project Compliance Hub (`jira:projectPage`)** — Scans recent project issues to compute aggregate Release Gate Verdict, Average Confidence Score, `SHIP / CONDITIONAL / BLOCK` distribution, **Spec Traceability Coverage %**, and a worst-first **Priority Risk & Spec-Drift Queue**.
3. **Rovo Agent (`rovo:agent`)** — `SpecShield Compliance Auditor` answers natural-language release-readiness queries in Rovo Chat using 4 live Forge actions.
4. **Atlassian MCP Server (`rovo:mcp`)** — `SpecShield Compliance MCP` exposes `audit-issue-context`, `audit-project-readiness`, `detect-spec-drift`, and `create-remediation-subtask` natively over Atlassian's Model Context Protocol for external AI coding agents.

---

## Live Screenshots (Verified on Jira Cloud `v2.1.0`)

### Executive Project Compliance Hub (`jira:projectPage`)
![SpecShield Compliance Hub](docs/screenshots/07_compliance_hub.png)

### Live Issue Release Confidence Gates (`jira:issuePanel` — `SHIP` vs `BLOCK` + 1-Click Remediation)
| Compliant Ticket (`100/100 SHIP · 5/5 Gates`) | Blocked Ticket (`15/100 BLOCK` + Remediation & KVS) |
| :---: | :---: |
| ![MED-1 100/100 SHIP](docs/screenshots/02_med1_ship_100.png) | ![MED-2 15/100 BLOCK](docs/screenshots/04_med2_block_15.png) |

| 1-Click Remediation & Immutable Forge KVS | Multi-Industry Switch (`ISO 13485` / `SOC 2` / `ISO 26262`) |
| :---: | :---: |
| ![MED-2 Remediation & KVS](docs/screenshots/05_med2_remediation_kvs.png) | ![SOC 2 Rule Switch](docs/screenshots/06_soc2_rule_switch.png) |

---

## Architecture

```mermaid
flowchart LR
    U["Jira / Rovo / External AI IDE"] --> P["Jira Issue Panel (UI Kit 2)"]
    U --> H["Jira Project Compliance Hub (UI Kit 2)"]
    U --> R["Rovo Agent (rovo:agent)"]
    U --> M["Atlassian MCP Server (rovo:mcp)"]
    P & H & R & M --> F["Forge Resolver & Shared Actions (nodejs24.x arm64)"]
    F --> E["Deterministic Compliance & Spec-Drift Engine"]
    F --> J["Jira Cloud REST API v3 (asApp)"]
    F --> K["Forge Key-Value Storage (@forge/kvs)"]
```

---

## Repository Structure

```text
specshield-ai/
├── manifest.yml                       # Forge modules: jira:issuePanel, jira:projectPage, rovo:agent, rovo:mcp, action
├── package.json                       # Minimal native Forge deps (@forge/api, @forge/bridge, @forge/kvs, @forge/react, @forge/resolver)
├── src/
│   ├── index.js                       # UI Kit resolvers + shared Rovo/MCP action handlers + multi-locale Jira issue creation
│   ├── engine/
│   │   ├── complianceEngine.js        # Deterministic 3-industry compliance & spec-drift scoring engine
│   │   └── complianceEngine.test.js   # Node built-in test runner unit tests (3/3 passing)
│   └── frontend/
│       ├── issuePanel.jsx             # Native UI Kit 2 Issue Panel (score, gates, rule switcher, remediation, KVS attestation)
│       └── projectPage.jsx            # Native UI Kit 2 Executive Compliance Hub (portfolio summary + risk queue)
├── DEVPOST_SUBMISSION.md              # Full Devpost write-up & demo recording guide
└── LICENSE                            # MIT License
```

---

## Local Testing & Deployment

```bash
# 1. Install dependencies & run unit tests
npm install
npm test

# 2. Validate & deploy to your own Atlassian Developer Cloud site
forge login
forge register
forge lint
forge deploy
forge install --product jira
```
