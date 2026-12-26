# MVM Studio — Frontend CRM Prototype

A clickable React + TypeScript + Vite concept prototype for presenting the proposed MVM Studio management workflow to the client.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Demo workspaces
- Founder: overview, finance, event profitability, team, approvals and inventory allocation.
- Manager: bookings, quotations, calendar, crew assignment, shoot workflow, delivery and event expenses.
- HR & Marketing: studio/temporary staff directory, attendance, payroll, enquiries, follow-ups, campaigns and rewards.
- Staff: switch between Studio Staff and Temporary Staff. Temporary Staff only see event schedule/details, attendance and notifications; production galleries/editing/albums are hidden.
- Client: their own booking, package, payments, selection, gallery, downloads and support.
- Admin: system dashboard, role/access, automations, audit and configuration concepts.

## Prototype boundaries
This is intentionally frontend-only. There is no real authentication, backend, database, API, cloud storage, WhatsApp/email integration, payment gateway, PDF generation, or persistent data. Forms use browser validation and update the current demo session where implemented. Demo figures and people are illustrative only. The five sample bookings are seed data, not MVM Studio's real records.

## Important workflow concepts represented
- New booking form with required fields, phone/email/date/amount validation.
- Quote builder with discount, GST, advance percentage and payment terms preview.
- Separate Studio Staff and Temporary Staff experiences.
- Founder-owned inventory with drag-and-drop camera/lens allocation to an event.
- Client JPG-only selection concept; CR3 RAW files remain private and are mapped later by asset ID in the backend.
- Finance separates contract value, collected amount and outstanding balance.

## Next development phase
Connect server-side authentication and RBAC, PostgreSQL/API, file storage and RAW/JPG pairing, invoice/receipt generation, notification queues, official WhatsApp/email services, audit logging, and persistent workflow state. Confirm retention, permissions and financial rules with the client before implementing them.

## Online link (GitHub Pages)
1. Repo la push pannunga (branch: `main`).
2. GitHub la: Settings > Pages > Source: **GitHub Actions**.
3. Actions tab la "Deploy demo to GitHub Pages" run aagum. Mudinjadhum link: `https://<username>.github.io/<repo-name>/`
4. Ovvoru `git push` ku link auto-update aagum.

Gotchas:
- Free plan la **public repo** ku mattum Pages kedaikkum. Private repo ku paid plan venum.
- Site **yaarum paakkalaam** (repo private irundhaalum). Real client data demo la podaadheenga.
- URL la `#/client` nu varum (HashRouter), refresh pannaalum 404 varaadhu.
- Vercel la deploy panna kooda same code work aagum.
