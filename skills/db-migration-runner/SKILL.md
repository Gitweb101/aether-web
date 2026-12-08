# Database Migration Runner

## Purpose

Handle database migration requests without violating AETHER's current zero-backend architecture.

## Default behavior

The current product has no database, persistence layer, or migration system. Do not initialize a database or generate/run migrations for the existing MVP. Explain the scope conflict and obtain explicit approval for a persistent backend before proceeding.

## If persistence is explicitly approved

1. Confirm the data requirements, database choice, deployment target, backup/rollback expectations, and ownership of personal data.
2. Inspect the repository's actual migration tooling and conventions; do not assume a database or introduce a migration framework without agreement.
3. Design the smallest schema that meets the approved requirement, including data minimization and retention needs.
4. Create an additive, reviewable migration with a rollback/forward-recovery plan consistent with the chosen tool.
5. Validate the migration against a disposable/local database and report the exact validation performed. Never run destructive or production migrations without explicit authorization.

## Constraints

- Never place database credentials in frontend code or static environment variables.
- Do not persist lead submissions merely to bypass the configured webhook.
- Payment is out of current scope; if approved later, use Flutterwave only and never Paystack.
