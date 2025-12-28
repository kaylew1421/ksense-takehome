# ksense-takehome

A Node.js–based healthcare assessment tool that validates patient data, applies risk-scoring rules, and submits categorized results to an external API.

This project was completed as a take-home assessment with a focus on data quality, correctness, test coverage, and production-ready code hygiene, rather than unnecessary complexity.

## Overview

The application retrieves patient data from a remote API, evaluates each record using deterministic validation and scoring rules, and submits categorized results back to the assessment endpoint.

The workflow emphasizes:

- Defensive data validation
- Clear, explainable scoring logic
- Clean separation of concerns
- Testability and maintainability

## High-Level Flow

1. Fetch patient records from the assessment API
2. Validate critical data fields (blood pressure, temperature, age)
3. Apply scoring logic to determine patient risk
4. Categorize patients into:
   - High-risk patients
   - Fever patients
   - Data-quality issue patients
5. Submit results to the API
6. Persist a submission log locally for traceability

## Tech Stack

- **Runtime:** Node.js (CommonJS)
- **HTTP:** node-fetch
- **Environment Management:** dotenv
- **Testing:** Jest
- **Linting:** ESLint
- **Validation & Scoring:** Custom domain logic

## Project Structure
```
.
├── src/
│   ├── __tests__/              # Unit tests
│   │   ├── scoring.test.js
│   │   └── validation.test.js
│   ├── api/
│   │   └── fetchPatients.js    # API client
│   ├── utils/
│   │   ├── scoring.js          # Risk scoring logic
│   │   └── validation.js       # Data validation rules
│   └── assessment.js           # Main assessment script
├── .env.example
├── .eslintrc.cjs
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Setup & Run

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment variables
```bash
cp .env.example .env
```

Edit `.env`:
```
API_KEY=your_api_key_here
```

**Security note:**  
`.env` files and secrets are intentionally excluded from version control.

### 3. Run the assessment
```bash
node src/assessment.js
```

The script will:

- Fetch patients
- Process and categorize them
- Submit results
- Write a `submission.log` file locally

## Quality Checks

Run automated tests:
```bash
npm test
```

Run linting:
```bash
npm run lint
```

Both commands complete with zero warnings or errors.

## Validation & Scoring Logic

### Validation Rules

- Blood pressure must be in systolic/diastolic format
- Temperature must be a valid number
- Age must be a number within a realistic range (0–120)

Records failing validation are flagged as data-quality issues and excluded from risk scoring.

### Scoring

Patient risk scores are calculated using independent scoring functions for:

- Blood pressure
- Temperature
- Age

Scores are summed to determine overall risk classification.

## What This Project Demonstrates

- **Data quality awareness** through deterministic validation
- **Clear business logic** with explainable scoring rules
- **Test-driven confidence** using Jest unit tests
- **Production hygiene** (linting, env handling, clean repo)
- **Intentional simplicity** with no unnecessary abstractions

## Improvements Since July Submission

This version reflects significant iteration and refinement since the initial July submission, with a focus on correctness, maintainability, and professional engineering practices.

Key improvements include:

### Added comprehensive unit tests
Introduced Jest tests for validation and scoring logic to ensure correctness, catch edge cases, and document expected behavior.

### Strengthened data validation rules
Expanded validation logic (e.g., realistic age ranges, stricter type checks) to better reflect real-world healthcare data quality requirements.

### Introduced consistent linting
Added ESLint and resolved all warnings to enforce consistent code style and eliminate unused or dead code.

### Refactored the main assessment script
Cleaned up duplicated logic, clarified control flow, and ensured the script acts as a clear orchestrator of fetching, validation, scoring, and submission.

### Improved repository hygiene
Removed generated artifacts and dependencies from version control, added `.env.example`, and ensured secrets and logs are excluded.

### Aligned documentation with implementation
Updated the README to accurately reflect the current Node.js-based architecture and execution model.

These changes were made to demonstrate iterative improvement, attention to feedback, and readiness for production-quality workflows.

## Future Improvements

- Add integration tests for API submission
- Introduce structured logging instead of file output
- Add CI to enforce tests and linting on push
- Parameterize scoring thresholds via configuration

## Notes

This project is intentionally scoped to demonstrate sound engineering judgment, clean code practices, and thoughtful validation over UI or framework complexity.