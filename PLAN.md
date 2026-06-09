# Clean-Room Plan: Netter Public Concept Demo

## Target

- Target: Netter (`netter`)
- YC source: https://www.ycombinator.com/companies/netter
- Public website consulted: https://netter.ai
- Public repo: https://github.com/PalmerMichaels/netter-public
- Master issue reference: #120

## Public Evidence Reviewed

Public descriptions present Netter as a software platform for mid-market companies with scattered operational data. The observed public concept includes connecting data sources, cleaning and centralizing records into a business model, building analytics/workflows/ML-style outputs, and providing operational visibility for examples such as receivables collection, HR anomaly detection, occupancy prediction, retail segmentation, and site control towers.

The public evidence describes a copyable software category. It does not require reproducing non-software services, private datasets, regulated workflows, proprietary integrations, logos, branding, UI, assets, or customer-specific implementations.

## Clean-Room Scope

This repository will implement an original TypeScript command-line demo named `Midmarket Data Ops Lab`. It demonstrates the broad public concept end-to-end with synthetic data and mocked integrations only.

Included capabilities:

- Load synthetic records from local JSON files that represent disconnected source systems.
- Normalize records into a small internal ontology of sites, invoices, payments, occupancy, staff events, and retail activity.
- Reconcile invoices to payments with transparent deterministic rules.
- Route collection tasks for unmatched or underpaid invoices.
- Detect HR and operational anomalies from generated patterns.
- Produce a simple occupancy forecast using recent synthetic observations.
- Segment synthetic retail customers by loyalty, spend, and demographic-like attributes.
- Emit an auditable JSON report and text summary without calling external services.

Excluded capabilities:

- No Netter assets, names in product UI, logos, screenshots, copy, or styling.
- No customer data, healthcare records, payment credentials, protected health information, or regulated decisions.
- No real third-party connectors, SaaS APIs, email delivery, Slack/Teams notifications, OAuth, scraping behind access controls, or GitHub Projects/issue synchronization.
- No claims of parity with Netter's product, models, architecture, security posture, or integrations.

## Implementation Steps

1. Create a minimal Node.js TypeScript project with `src/`, `data/`, `test/`, `README.md`, and `PLAN.md`.
2. Build pure functions for loading seed data, reconciliation, anomaly detection, forecasting, segmentation, and workflow routing.
3. Provide a CLI entry point that writes a deterministic report to `dist/report.json` and prints an operator-readable summary.
4. Add validation tests using Node's built-in test runner and TypeScript compilation.
5. Document clean-room limitations and local run commands.

## Validation Plan

- `npm test` compiles the TypeScript project and runs deterministic unit tests.
- `npm run demo` builds and runs the end-to-end synthetic workflow.
- Validation must pass locally before commit and push.
