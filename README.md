# Vehicle Data Checker

Vehicle Data Checker is a small React and TypeScript web application that reviews simulated vehicle sensor readings and flags records that may need attention.

## The challenge

Geotab's Vehicle Systems Engineering job posting describes work involving the collection of high-quality vehicle data and the investigation of data-quality issues that affect Geotab's products. When vehicle readings are missing or outside expected limits, it can be harder for a fleet-data platform to provide dependable information. This project demonstrates a basic way to identify those records before they are used for further analysis.

## What it does

- Displays a table of simulated vehicle sensor readings.
- Checks engine temperature, battery voltage and speed for missing or out-of-range values.
- Summarizes valid records and records that need attention.
- Opens a detail view showing validation results for an individual vehicle.
- Lets a user add a sample reading, including intentionally missing values for testing.
- Supports searching, filtering and exporting records as a CSV report.

## Quick start

Requires Node.js and npm. From the project folder, run:

```bash
npm install
npm run dev
```

Open the local address printed by Vite (usually `http://localhost:5173`).

---

## Validation rules

The application uses clearly labelled demonstration ranges:

| Reading | Demonstration range |
|---|---:|
| Engine temperature | 40–110 °C |
| Battery voltage | 11.5–15.5 V |
| Vehicle speed | 0–160 km/h |

A value is flagged if it is missing or outside its demonstration range. These values are simplified project rules for demonstrating data validation. They are not manufacturer specifications, diagnostic trouble codes, or safety thresholds, and should not be used to diagnose a real vehicle.

## Technologies

- React
- TypeScript
- Vite
- CSS
- Lucide icons

## Project structure

```text
vehicle-data-checker/
├── index.html
├── package.json
├── README.md
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
└── src/
    ├── App.tsx
    ├── main.tsx
    └── styles.css
```

## Scope and future improvements

This prototype intentionally uses local sample data so it can be run without a server, database, vehicle hardware or external API. With more time, the next step would be to connect a backend and database, then test the validation process against a larger set of real, authorized vehicle telemetry data and vehicle-specific specifications.

## Employer connection

Target employer: Geotab. Target role: Vehicle Systems Engineering. The project was inspired by the job posting's responsibilities for collecting high-quality vehicle data and investigating data-quality issues.

Job posting: [Geotab – Vehicle Systems Engineering (Indeed)](https://ca.indeed.com/viewjob?jk=86614161857a22c8)
