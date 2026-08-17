# SwasthAI — AI-Powered Personalized Preventive Health & Lifestyle Assistant

SwasthAI is a production-grade, privacy-focused, AI-powered preventive health and lifestyle assistant built with Next.js 15+, TypeScript, Tailwind CSS, Prisma ORM, and Google Gemini API.

Unlike static fitness apps, SwasthAI operates a continuous **Adaptive Closed-Loop Engine**:
`USER → HEALTH ASSESSMENT → HEALTH PROFILE → PERSONALIZATION ENGINE → DAILY HEALTH PLAN → USER BEHAVIOUR → FEEDBACK → ADAPTIVE ENGINE → UPDATED PLAN`

---

## Key Features

1. **20-Metric Health Assessment & Onboarding**: Biometrics, goals, dietary preferences, allergies, sleep schedules, workout experience, stress levels, medical history, and screen time.
2. **Deterministic Health Calculation Engine**: Code-level peer-reviewed formulas (Mifflin-St Jeor BMR, TDEE, macronutrient distribution, hydration target) separated cleanly from LLM logic.
3. **Adaptive Health Engine (Primary Differentiator)**: Real-time recalculation of stored daily plan items based on triggers:
   - **Sleep Debt (<6 Hours)**: Lowers workout intensity to active recovery & stretching.
   - **Time Constraint (e.g. 20 Mins)**: Compresses workout into express bodyweight circuit.
   - **Equipment Restriction**: Replaces gym equipment with bodyweight alternatives.
   - **Dietary Exclusion**: Swaps specific foods (e.g. paneer) with high-protein plant/pulse alternatives.
4. **Structured Indian Food & Exercise Databases**: Curated nutritional values per serving for dal, rajma, chole, paneer, curd, sattu, poha, sprouts, etc., and equipment-filtered exercises.
5. **Health Twin Analytics**: 7-day lifestyle evolution trends, sleep stability score, hydration adherence, and evidence-based preventive insights.
6. **Medical Lab Report OCR Extractor**: Extract key diagnostic markers (HbA1c, Serum Cholesterol, Vitamin D, Hemoglobin) with reference range badges and red-flag warning escalation.
7. **Context-Aware AI Assistant**: Tool-calling assistant that directly executes service logic and mutates daily plan state.
8. **Privacy, Consent & Data Ownership**: HttpOnly JWT session cookies, full GDPR JSON data export, and permanent account erasure.

---

## Tech Stack & Architecture

- **Framework**: Next.js 15+ (App Router, Server Actions, API Routes)
- **Language**: TypeScript (Strict mode enabled)
- **Styling**: Tailwind CSS
- **Database & ORM**: Prisma ORM with SQLite (Postgres ready)
- **Security & Auth**: HttpOnly JWT Cookies (`jose`), `bcryptjs` password hashing, Zod validation
- **AI Provider**: Google Generative AI (`@google/generative-ai`) with intelligent local rule fallback
- **Testing**: Vitest unit test runner

---

## Local Development & Setup

### 1. Prerequisites
- Node.js >= 18.0.0
- npm >= 9.0.0

### 2. Environment Configuration
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Ensure `.env` contains:
```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="swasth_ai_secure_jwt_secret_key_2026_super_safe"
GEMINI_API_KEY="" # Optional: Add your Gemini API Key for full AI generation
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Database Setup & Migrations
```bash
npx prisma db push
```

### 5. Run Unit Tests
```bash
npm test
```

### 6. Run Development Server
```bash
npm run dev
```
Open `http://localhost:3000` in your browser.

---

## Production Build
To create an optimized production bundle:
```bash
npm run build
npm start
```

---

## ABDM / ABHA Integration Roadmap

SwasthAI is architected with strict HL7 FHIR / ABDM data schema compatibility. Future integration steps include:
- Integrating ABDM M1 (ABHA creation & verification).
- ABDM M2 (Health Information Provider / Repository link for authentic lab reports).
- ABDM M3 (Health Information User consent manager integration).

---

## Medical Disclaimer

SwasthAI provides generalized preventive lifestyle, nutrition, hydration, and fitness guidance only. It does not provide clinical medical diagnoses, treatment prescriptions, or replace consultation with qualified healthcare professionals.
