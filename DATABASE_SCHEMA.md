# SwasthAI — Database Schema Specification (v3 Final Aligned)

## Database Engine
- **Engine**: PostgreSQL
- **ORM**: Prisma Client (`provider = "postgresql"`)

## Entity Details

### 1. `health_profiles` Table
- `id`: UUID (Primary Key)
- `userId`: UUID (Foreign Key -> `users.id`, Unique)
- `age`: Integer
- `gender`: Enum (`MALE`, `FEMALE`, `OTHER`)
- `heightCm`: Float
- `weightKg`: Float
- `activityLevel`: Enum (`SEDENTARY`, `LIGHTLY_ACTIVE`, `MODERATELY_ACTIVE`, `VERY_ACTIVE`, `EXTRA_ACTIVE`)
- `fitnessGoal`: Enum (`WEIGHT_LOSS`, `MUSCLE_GAIN`, `MAINTENANCE`, `ENDURANCE`, `GENERAL_WELLNESS`)
- `foodPreference`: Enum (`VEGETARIAN`, `NON_VEGETARIAN`, `VEGAN`, `EGGETARIAN`)
- `allergies`: Text
- `dietaryRestrictions`: Text
- `sleepScheduleHours`: Float
- `dailyRoutine`: Text
- `workoutExperience`: Enum (`BEGINNER`, `INTERMEDIATE`, `ADVANCED`)
- `workoutEnvironment`: Enum (`GYM`, `HOME`, `OUTDOORS`, `NO_EQUIPMENT`, `UNAVAILABLE`)
- `availableWorkoutMins`: Integer
- `existingHealthConditions`: Text
- `currentMedications`: Text
- `lifestyleInfo`: Text
- `stressLevel`: Enum (`LOW`, `MODERATE`, `HIGH`)
- `typicalDailyActivity`: Text
- `screenTimeHours`: Float
- `calculatedBmr`: Float
- `calculatedTdee`: Float
- `targetWaterMl`: Float
- `targetCalories`: Float
- `targetProteinG`: Float
- `targetCarbsG`: Float
- `targetFatG`: Float

### 2. `daily_logs` Table
- `id`: UUID (Primary Key)
- `userId`: UUID (Foreign Key -> `users.id`)
- `date`: VarChar (`YYYY-MM-DD`, Composite Unique with `userId`, Indexed)
- `sleepHours`: Float?
- `sleepClassification`: Enum? (`GOOD`, `MODERATE`, `LOW`)
- `sleepQuality`: VarChar?
- `waterIntakeMl`: Float
- `workoutCompleted`: Boolean
- `workoutDurationMins`: Integer?
- `mealAdherenceScore`: Integer?
- `perceivedStress`: VarChar?
- `userNotes`: Text

### 3. `consent_records` & `audit_logs` Tables (Designed with DPDP Act 2023 Principles)
- `consent_records`:
  - `id`: UUID (Primary Key)
  - `userId`: UUID (Foreign Key -> `users.id`)
  - `purpose`: VarChar (`DATA_PROCESSING`, `AI_ASSISTANT`, `LAB_REPORT_PARSING`)
  - `consentNotice`: Text (Notice text designed with DPDP Act 2023 principles in mind)
  - `granted`: Boolean, `grantedAt`: Timestamp, `withdrawnAt`: Timestamp?
- `audit_logs`:
  - `id`: UUID (Primary Key)
  - `userId`: UUID?
  - `action`: VarChar (`USER_LOGIN`, `PROFILE_UPDATE`, `PLAN_ADAPTED`, `REPORT_UPLOADED`, `DATA_EXPORT`, `CONSENT_WITHDRAWN`)
  - `details`: Text, `ipAddress`: VarChar
