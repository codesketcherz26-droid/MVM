# Prototype gaps and next development phases

## Current status
This ZIP is a frontend demonstration. It does not include or verify a production backend, live database, authentication, RBAC enforcement, persistent records, real media storage or third-party integrations. The original repository and any database must be inspected separately before claiming that backend features already exist.

## Frontend concept coverage
| Area | Prototype status |
|---|---|
| Founder, Manager, HR & Marketing, Staff, Client and Admin workspaces | Screens included |
| Admin mode for Founder, Manager and HR & Marketing | Demo navigation included |
| Booking form and validation | Interactive browser form |
| Quotation builder | Interactive form and total preview; no PDF or sending |
| Studio Staff vs Temporary Staff | Separate demo navigation and access concepts |
| Founder inventory allocation | Drag-and-drop gear allocation demo |
| Finance, expenses and profitability | Illustrative screens and sample data |
| Leads, follow-ups, staff and payroll | Illustrative screens and forms |
| JPG selection / CR3 mapping | Conceptual selection UI only; no real files |
| Client gallery, album review and delivery | Workflow screens only |
| Automation, audit and approvals | Illustrative screens only |

## Suggested production development order
1. Confirm final requirements, user types, approval rules and retention policy with MVM Studio.
2. Design the database and API around clients, enquiries, quotes, bookings, functions, crew, inventory, expenses, payments, assets, selections, editing, albums and delivery.
3. Implement authentication and server-side role-based permissions, including client data isolation and temporary-staff restrictions.
4. Connect booking, quotation, calendar, crew and founder-controlled equipment allocation.
5. Implement finance, invoice/receipt generation, expenses, payroll and approvals.
6. Implement secure media storage, JPG gallery, CR3/JPG asset matching, missing-pair alerts and editor export manifests.
7. Implement editing, album approval, revisions and final delivery.
8. Add official WhatsApp/email integrations, background jobs, retries, automation settings, consent checks and audit logs.
9. Add backups, monitoring, exports and security testing.

## Important
Do not treat sample figures, demo people, phone numbers, event dates, automation statuses or profitability values as real studio records. Do not implement automatic file deletion until the client confirms the retention and legal/business requirements.
