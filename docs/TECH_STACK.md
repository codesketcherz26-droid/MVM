# Technical direction

## Current prototype
- React + TypeScript + Vite frontend.
- Local illustrative demo data in `src/data.ts`.
- Browser state for form interactions and drag/drop inventory demonstration.
- No backend, authentication, database, API or external integration is included.

## Proposed production architecture (to confirm before implementation)
- Frontend: continue React + TypeScript.
- Backend: Node.js + Express (or confirm the client's preferred existing API).
- Database: PostgreSQL.
- Background jobs: Redis + BullMQ for reminders, exports and notification tasks.
- Media: private cloud JPG delivery and controlled studio RAW storage/NAS with encrypted offsite backup.
- RAW/JPG metadata: stable asset IDs, filename/EXIF matching, missing-pair alerts and manual pairing fallback.
- Notifications: official WhatsApp Business Platform and transactional email provider, subject to consent and provider rules.

The production stack, hosting and storage pricing should be validated before development. Do not treat this concept document as an implementation commitment.
