# Midmarket Data Ops Lab

An original clean-room TypeScript demo inspired only by public descriptions of a mid-market data operations platform. It turns disconnected synthetic source data into reconciled records, workflow tasks, anomaly flags, forecasts, and customer segments.

## Clean-Room Notice

This is not Netter and is not affiliated with Netter. It does not use Netter code, branding, assets, private data, customer data, product internals, credentials, or third-party services. All data is synthetic and all integrations are mocked as local JSON files.

This project is a non-regulated demonstration. It must not be used for healthcare, finance, HR, collections, safety, legal, or employment decisions.

## What It Demonstrates

- Local source ingestion from independent JSON files.
- A small internal ontology for sites, receivables, occupancy, HR events, and retail activity.
- Deterministic invoice/payment matching and task routing.
- Simple anomaly detection for staff and site operations.
- Lightweight occupancy forecasting over synthetic observations.
- Synthetic retail customer segmentation.
- Auditable report generation with no network calls.

## Run Locally

```bash
npm install
npm test
npm run demo
```

The demo writes `dist/report.json` and prints a concise operations summary.

## Scripts

- `npm run build`: compile TypeScript into `dist/`.
- `npm test`: compile and run validation tests.
- `npm run demo`: compile and run the synthetic end-to-end workflow.

## Data

Synthetic seed records live in `data/sources.json`. They intentionally model disconnected operational sources without including any real people, companies, invoices, medical data, payment data, credentials, or protected information.

## Limitations

- Matching, forecasting, segmentation, and anomaly detection are deterministic teaching examples, not production ML.
- Connectors are mocked local files only.
- Workflow actions are generated as report rows only; no email, messaging, ticketing, billing, HR, or database systems are contacted.
- Security, governance, observability, permissioning, and deployment behavior are simplified for a local demo.
