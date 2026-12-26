# Roles and access model — prototype

| Role | Main workspace | Scope |
|---|---|---|
| Founder | Overview, finance, revenue, expenses, profitability, team, approvals, reports, inventory & gear | Studio-wide business view. Founder decides camera/lens allocation for each event. Can switch to Admin mode. |
| HR & Marketing | Staff directory, attendance, leave, payroll, recruitment, leads, follow-ups, campaigns, referrals, consent and reviews | People and growth operations. Can switch to Admin mode. |
| Manager | Bookings, quotations, calendar, crew assignment, equipment allocation, shoot progress, photo selection, editing, delivery, tasks and event expenses | Day-to-day studio operations. Can switch to Admin mode. |
| Studio Staff | Personal schedule, tasks and job-role-based production tools | May receive uploads, editing and album work depending on job role. |
| Temporary Staff | Assigned event date, venue, reporting time, role, attendance and notifications | No client photo gallery, RAW/JPG selection, editing queue or album workspace. |
| Client | Own booking, package, payment, photo selection, gallery, album approval, downloads and support | Client portal is restricted to that client's own booking data in the intended production system. |
| Admin | System dashboard, clients, packages, roles, audit, automation, finance, photo management and settings | System-wide configuration. In the demo, Founder, HR & Marketing and Manager have an Admin mode switch. |

**Important:** The prototype only demonstrates the screens and intended navigation. These are not security controls. Production access must be enforced by server-side authentication and role-based authorization. The three named business roles receive admin access; a separate spare admin account is not assumed.
