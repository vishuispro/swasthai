# SwasthAI — Security & Privacy Specification (v3 Final Aligned)

## 1. Designed with DPDP Act 2023 Principles
SwasthAI is designed with **India's Digital Personal Data Protection (DPDP) Act 2023** principles in mind:
- **Purpose-Based Consent**: Itemized consent records in `ConsentRecord` table.
- **Right to Erasure**: Permanent data deletion flow (`POST /api/privacy/delete`) purging user records from PostgreSQL.
- **Data Portability**: Full JSON export downloadable anytime (`POST /api/privacy/export`).
- **Audit Trail Logging**: Sensitive actions logged into `AuditLog` table.
- **Language**: Designed with DPDP Act 2023 principles in mind (No legal certification claim).

## 2. Data Minimization & Location Privacy
- **Explicit Preference Controls**: The application uses user-selected `workoutEnvironment` (`GYM`, `HOME`, `OUTDOORS`, `NO_EQUIPMENT`, `UNAVAILABLE`).
- **Zero GPS Tracking**: The system does **not** track, infer, or store precise GPS or physical location data.
