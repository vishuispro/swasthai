# SwasthAI — API Specification (v3 Final Aligned)

## Health Assessment & Profile Endpoints
- `GET /api/profile` — Retrieve user health profile biometrics and calculated targets.
- `POST /api/profile` — Save/Update profile biometrics including `workoutEnvironment` (`GYM`, `HOME`, `OUTDOORS`, `NO_EQUIPMENT`, `UNAVAILABLE`).

## Daily Planner & Tracking Endpoints
- `GET /api/planner/today` — Retrieve today's daily plan items, log status, and profile metrics.
- `PATCH /api/planner/item/[id]` — Toggle item completion status (`completed`: boolean).
- `POST /api/planner/log` — Submit daily metrics. Computes `sleepClassification`:
  - $\ge 7.5\text{ hrs}$ → `GOOD`
  - $6.0 \text{ to } 7.49\text{ hrs}$ → `MODERATE`
  - $< 6.0\text{ hrs}$ → `LOW` / `RECOVERY_FLAG` (Triggers low-intensity recovery adaptation).

## Adaptive Engine Endpoints
- `POST /api/adaptive/adapt` — Recalibrate today's plan items in PostgreSQL based on triggers:
  - `sleepHoursLogged`: Sleep $< 6.0\text{h}$ (`LOW`) → low-intensity active recovery & sleep debt advice. Sleep $6.0\text{--}7.49\text{h}$ (`MODERATE`) → standard plan maintained.
  - `workoutEnvironment`: `GYM`, `HOME`, `OUTDOORS`, `NO_EQUIPMENT`, `UNAVAILABLE`.
  - `availableMins`: Compress workout into express circuit.
  - `foodExclusion`: Replaces specified food item.

## Privacy Endpoints (Designed with DPDP Act 2023 Principles)
- `POST /api/privacy/consent` — Manage consent preferences.
- `POST /api/privacy/export` — Generate full JSON export of user health records.
- `POST /api/privacy/delete` — Permanent right-to-be-forgotten deletion.
