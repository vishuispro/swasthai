# SwasthAI — System Architecture Specification (v3 Final Aligned)

## Modular Service Boundaries (`/src/services`)

1. **`services/health`**: Pure deterministic TypeScript functions for BMR (Mifflin-St Jeor), TDEE, macronutrient distribution, and hydration target math.
2. **`services/food`**: Indian food database (macros per 100g/serving) and allergen/diet preference filter.
3. **`services/workout`**: Exercise database filtered by user-controlled `workout_environment` (`GYM`, `HOME`, `OUTDOORS`, `NO_EQUIPMENT`, `UNAVAILABLE`). No location or GPS tracking.
4. **`services/recommendation`**: Generates structured 24-hour daily plan items based on user profile.
5. **`services/adaptive`**: Takes daily triggers (sleep classification, time constraints, environment selection, food exclusions) and recalibrates plan items. Persists changes in PostgreSQL via Prisma.
6. **`services/analytics`**: Calculates Health Twin scores and trends from stored `DailyLog` database entries using documented sleep classification tiers (`GOOD`, `MODERATE`, `LOW`).
7. **`services/reports`**: Multi-stage lab report processing pipeline (`Validation → OCR → Parameter Extraction → Confidence Evaluation → Reference Comparison → User Verification`).
8. **`services/privacy`**: Designed with DPDP Act 2023 principles in mind. Handles consent records, data minimization, JSON data export generation, and cascade deletion.
9. **`services/ai`**: Abstraction wrapping Gemini API with tool execution capability (`adapt_today_plan`). Automatically defaults to local deterministic rule engine if API is unreachable.

## Key Architectural Principles

### 1. Consistent Sleep Classification Tiers
```
[Logged Sleep Hours]
         |
         +---> >= 7.5 hrs --------> Tier: GOOD (Optimal Rest)
         |
         +---> 6.0 to 7.49 hrs ---> Tier: MODERATE (Sufficient, Normal Plan)
         |
         +---> < 6.0 hrs ---------> Tier: LOW / RECOVERY_FLAG (Triggers Recovery Adaptation)
```

### 2. User-Controlled Workout Environment
- Replaces location tracking with explicit user choice:
  - `GYM`: Full resistance & machine equipment.
  - `HOME`: Dumbbells / Resistance bands.
  - `OUTDOORS`: Running / Calisthenics.
  - `NO_EQUIPMENT`: Bodyweight air squats, push-ups, planks.
  - `UNAVAILABLE`: Active recovery day.

### 3. Designed with DPDP Act 2023 Principles
- Designed with **India's Digital Personal Data Protection (DPDP) Act 2023** principles in mind.
- Implements consent logging (`ConsentRecord`), data minimization, right to deletion (`POST /api/privacy/delete`), data export (`POST /api/privacy/export`), and audit trail logging (`AuditLog`).
