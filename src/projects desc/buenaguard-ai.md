github: https://github.com/azizwhibi/buenaguard-ai

# BuenaGuard AI

## Overview

BuenaGuard AI (GoogleGuard AI) is a Google Workspace security platform and copilot combining zero-trust onboarding, GDPR/DSGVO DLP scanning and tenant posture auditing. It pairs local regex privacy filtering with Gemini analysis over read-only Google Drive and Sheets access, runs in live or offline mock mode, and exposes four admin tools through a stdio MCP server.

## Tech Stack

- **Python**: Core platform language
- **FastAPI**: REST API and executive dashboard
- **Pydantic**: Domain schemas and validation
- **Google Gemini**: Structured risk and compliance analysis
- **Model Context Protocol**: Stdio admin tool server
- **SQLite**: SHA-256 audit store
- **Google Drive API**: Read-only document access
- **Google Sheets API**: Compliance data access
- **OAuth 2.0**: Read-only Google authorisation
- **Docker**: Reproducible container image
- **Google Cloud Run**: Container deployment target
- **Pytest**: Offline test and contract suite

## ✨ Features

- GDPR/DSGVO DLP document scanner with local PII pre-filtering and tokenization
- Gemini-powered impact analysis with severity scoring and remediation guidance
- Zero-trust HR onboarding copilot assigning least-privilege organisational units
- Tenant security posture auditor for 2SV and S/MIME compliance
- Custom MCP server exposing domain status, OU hierarchy, DLP scanning and onboarding simulation
- FastAPI executive dashboard with live and mocked execution modes
- Hexagonal architecture with offline test and contract coverage
