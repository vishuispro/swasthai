# SwasthAI — Project Specification (Final v3 Alignment)

## 1. Executive Overview
**SwasthAI** is a production-grade, privacy-conscious, AI-powered preventive health and lifestyle platform engineered specifically for the Indian healthcare ecosystem to turn static health information into an adaptive, hyper-personalized daily lifestyle plan.

It operates a continuous **Adaptive Closed-Loop Engine**:
`USER → HEALTH ASSESSMENT → HEALTH PROFILE → PERSONALIZATION ENGINE → DAILY HEALTH PLAN → USER BEHAVIOUR → FEEDBACK → ADAPTIVE ENGINE → UPDATED PLAN (Persisted in PostgreSQL)`

## 2. Core Functional Requirements

### A. Health Profile & Data Minimization
- Collects only health metrics essential for lifestyle guidance: Age, Gender, Height, Weight, Activity Level, Fitness Goal, Food Preference, Allergies, Dietary Restrictions, Sleep Schedule, Daily Routine, Workout Experience, Workout Environment, Available Workout Time, Health Conditions, Current Medications, Stress Level, Screen Time.
- **Explicit Workout Environment Selection**: User directly controls `workout_environment`:
  - `GYM` (Full equipment access)
  - `HOME` (Dumbbells/Bands)
  - `OUTDOORS` (Cardio/Calisthenics)
  - `NO_EQUIPMENT` (Bodyweight only)
  - `UNAVAILABLE` (Rest/Active recovery day)
  - **No GPS/Location**: The application does **NOT** collect, request, or infer physical GPS location data.

### B. Consistent Sleep Classification System
Sleep hours logged across Health Twin, Adaptive Engine, Daily Planner, and Analytics are classified into three consistent tiers:
- **`GOOD` ($\ge 7.5\text{ hours}$)**: Optimal restorative sleep. Target maintained.
- **`MODERATE` ($6.0 \text{ to } 7.49\text{ hours}$)**: Sufficient sleep. Normal daily plan proceeds without severe alerts.
- **`LOW` / `RECOVERY_FLAG` ($< 6.0\text{ hours}$)**: Sleep debt detected. Recalibrates workout to low-intensity active recovery & restorative mobility.

### C. Designed with DPDP Act 2023 Principles
- **Privacy Positioning**: Designed with **India's Digital Personal Data Protection (DPDP) Act 2023** principles in mind. (No claim of official legal certification).
- **Core Implementation**:
  - Purpose limitation & itemized consent records (`ConsentRecord`).
  - Data minimization (no GPS tracking).
  - Permanent data deletion flow (`POST /api/privacy/delete`).
  - Data export (`POST /api/privacy/export`).
  - Audit logging of consent changes and sensitive actions in `AuditLog`.

### D. Production Database Architecture
- **Primary Database**: PostgreSQL (Prisma ORM with `provider = "postgresql"`).
- All entity states, plan iterations, daily logs, consent records, and audit events are strictly persisted in PostgreSQL.

### E. Multi-Stage Medical Report Pipeline
Lab reports follow a strict multi-stage extraction pipeline:
`PDF/Image File Validation → OCR/Text Extraction → Structured Marker Extraction → Confidence Score Calculation (0.0-1.0) → Reference Range Comparison → User Verification Step → Simple Educational Explanation`

- **Confidence Threshold Rule**: If OCR/extraction confidence is below 0.85 (or ambiguous formatting detected), the system **NEVER** silently trusts or persists the value. It flags the marker as `UNVERIFIED` and explicitly prompts the user to verify/edit the value before incorporation into the health profile.

### F. Health Twin Analytics Engine (Data-Driven)
- Every Health Twin score is derived deterministically from actual PostgreSQL daily logs over 7-day and 30-day windows:
  - `Sleep Stability Score`: Percentage of days classified as `GOOD` ($\ge 7.5\text{ hrs}$) or `MODERATE` ($6.0\text{--}7.49\text{ hrs}$).
  - `Hydration Adherence`: Ratio of average logged water intake vs target water volume ($\text{Logged} / \text{Target} \times 100$).
  - `Workout Adherence`: Percentage of scheduled workout sessions completed ($\text{Completed} / \text{Scheduled} \times 100$).
  - `Overall Composite Health Score`: Weighted average ($0.35 \times \text{Sleep} + 0.35 \times \text{Workout} + 0.30 \times \text{Hydration}$).

### G. Adaptive Health Engine (Deterministic Triggers)
- Recalibration rules executed in TypeScript service layer and saved directly to PostgreSQL:
  - **Sleep Debt (`LOW` / $<6.0\text{ hrs}$)**: Recalibrates workout to low-intensity active mobility (20 mins), reduces cardio strain.
  - **`MODERATE` Sleep ($6.0\text{--}7.49\text{ hrs}$)**: Sustains standard workout routine without severe recovery reduction.
  - **Environment Change (`workout_environment`)**: Adapts exercises according to selected preference (`GYM`, `HOME`, `OUTDOORS`, `NO_EQUIPMENT`, `UNAVAILABLE`).
  - **Time Constraint (e.g. 20 mins)**: Compresses workout into high-density bodyweight circuit.
  - **Dietary Restriction/Exclusion**: Replaces specific food (e.g. paneer) with protein-matched pulse/sprout alternatives.
  - **Missed Workout / Skipped Meal**: Adjusts remaining daily energy balance targets.
  - **Changed User Goal**: Recalculates BMR/TDEE deficit or surplus.

### H. AI Provider Failure Resilience
- The system remains **100% operational** even if the AI provider (Gemini) is offline or unreachable.
- All BMR/TDEE calculations, daily plan generation, adaptive recalibration, and report parsing run deterministically in code.

### I. Medical Safety Boundaries
- **Clear Categorization**:
  - *Lifestyle Guidance*: Diet, workout, hydration, sleep habit recommendations.
  - *Educational Information*: Lab parameter definitions and WHO/ICMR public health references.
  - *Red-Flag Escalation*: Lab values outside safe bounds (e.g., HbA1c $\ge 6.5\%$, Cholesterol $> 240\text{ mg/dL}$) trigger a non-intrusive physician consultation warning banner.
- **Strict Constraint**: Never diagnose diseases, prescribe medication, or alter dosages.
