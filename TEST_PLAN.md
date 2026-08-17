# SwasthAI — Test Plan Specification (v3 Final Aligned)

## 1. Unit Testing Requirements

### A. Sleep Classification & Adaptive Engine
- Test consistent classification tiers:
  - $\ge 7.5\text{ hrs}$ → `GOOD` (Normal plan)
  - $6.0 \text{ to } 7.49\text{ hrs}$ → `MODERATE` (Standard plan maintained, no severe alert)
  - $< 6.0\text{ hrs}$ → `LOW` / `RECOVERY_FLAG` (Triggers low-intensity recovery adaptation)

### B. Workout Environment Adaptation
- Test explicit user preference switches:
  - `GYM` → Barbell/Machine exercises included.
  - `HOME` → Dumbbells/Bands included.
  - `OUTDOORS` → Running/Calisthenics included.
  - `NO_EQUIPMENT` → Bodyweight air squats, push-ups, planks.
  - `UNAVAILABLE` → Active recovery day.

### C. Health Twin Analytics Engine
- Test math calculations for sleep stability score, workout adherence %, and hydration adherence %.
