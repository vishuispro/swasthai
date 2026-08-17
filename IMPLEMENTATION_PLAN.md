# SwasthAI — Implementation Execution Roadmap (v3 Final Aligned)

## Phase Breakdown

### Phase 1: PostgreSQL & Core Infrastructure Setup
- Configure Prisma ORM with PostgreSQL provider (`provider = "postgresql"`).
- Database migrations for PostgreSQL schema entities.
- JWT session cookie authentication & password hashing.

### Phase 2: Onboarding & Health Assessment Module
- 20-field health profile form with Zod validation. Includes explicit `workoutEnvironment` selection (`GYM`, `HOME`, `OUTDOORS`, `NO_EQUIPMENT`, `UNAVAILABLE`).

### Phase 3: Deterministic Health Calculation Engine
- Pure functions for BMR (Mifflin-St Jeor), TDEE, Macros, Hydration.
- Consistent sleep classification tiers (`GOOD` $\ge 7.5\text{h}$, `MODERATE` $6.0\text{--}7.49\text{h}$, `LOW` $< 6.0\text{h}$).
- 100% unit test coverage in Vitest.

### Phase 4: Food & Workout Database Services
- Indian Food Database with exact macros per 100g/serving.
- Exercise database filtered by `workoutEnvironment` preference.

### Phase 5: PostgreSQL Daily Planner & Recommendation Engine
- Structured 24-hour daily plan generator saved to PostgreSQL.

### Phase 6: PostgreSQL Adaptive Closed-Loop Engine
- Trigger-based recalibration (`LOW` sleep $<6.0\text{h}$, time constraints, `workoutEnvironment`, food exclusions). Saved to PostgreSQL.

### Phase 7: Health Twin Analytics Engine
- Formula-driven Health Twin scores derived strictly from stored `DailyLog` database entries.

### Phase 8: Multi-Stage Medical Report Pipeline
- File validation → OCR text extraction → parameter parser → confidence score evaluation. Low-confidence ($< 0.85$) user verification step.

### Phase 9: Context-Aware AI Health Assistant & Offline Resilience
- Gemini API tool-calling assistant with deterministic local rule fallback.

### Phase 10: Designed with DPDP Act 2023 Principles
- Purpose-based consent records, JSON export, permanent deletion, audit logging.
