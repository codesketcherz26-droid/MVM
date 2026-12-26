# MVM Studio workflows — frontend concept

## Enquiry to booking
1. Capture client name, phone, email, event type, event date, venue, package, booking value, advance and enquiry source.
2. Validate required fields and basic phone/email/date/amount inputs.
3. Prepare a quotation with package, additional items, discount, GST, advance percentage and payment terms.
4. On acceptance, convert the quote into a confirmed booking and create the event record.
5. Production backend phase: create invoice/receipt, calendar entry and relevant client/team notifications.

## Event operations
- Manager checks calendar, event conflicts, crew availability and shoot schedule.
- Founder allocates inventory: cameras, lenses, stabilizers and other equipment using event-specific allocation.
- Studio Staff can receive production tasks based on their job role.
- Temporary Staff only need event date, venue, reporting time, assigned function/role and attendance. They do not need photo selection, editing or album modules.

## Photo selection and delivery
1. Studio imports CR3 RAW + JPG pairs and culls unusable images.
2. Client sees JPG previews only; RAW files remain private to the studio.
3. Each JPG/RAW pair receives a stable asset ID. Client selections are stored against that ID.
4. The studio maps selected JPG IDs to CR3 originals and prepares an editor export manifest.
5. Editing, album layout, client review, revision, approval, QC and final delivery are tracked as separate milestones.

## Finance and automation
- Keep booking/contract value separate from money actually collected and outstanding balance.
- Record event expenses, freelancer payments, vendor costs, refunds and overheads separately.
- Planned triggers include booking confirmation, payment received/overdue, crew assignment, event reschedule, photo selection completion, editing completion, album approval and final delivery.
- Production backend phase: official WhatsApp/email integrations, queue/retry, invoice PDF, audit trail and automation logs.

## Demo boundaries
Forms and selected controls are interactive in the browser. No real account, database, invoice, notification, file upload, payment or message is created. Demo data is illustrative. Retention/deletion policy must be confirmed by MVM Studio before implementation; no automatic deletion is specified here.
