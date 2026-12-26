# Consolidated MVM Studio prototype scope

This document describes the current frontend concept, not a verified backend implementation.

## Decisions reflected in the prototype
- Founder, HR & Marketing and Manager have separate workspaces and can switch to the Admin workspace in the demo.
- Admin is shown as a system-wide workspace. A separate spare admin account is not assumed.
- Workforce is split into **Studio Staff** and **Temporary Staff**. Studio Staff can receive role-based production work. Temporary Staff only need event assignment details, reporting time, attendance and notifications; they do not need client gallery, editing or album access.
- Inventory management and event camera/lens allocation are placed in the Founder workspace. Founder decides which gear is allocated to each function.
- Manager handles booking operations, quotations, calendar, crew assignments, shoot progress, photo workflow, editing coordination, delivery and event expenses.
- HR & Marketing handles staff records, attendance, leave, payroll, recruitment, leads, follow-ups, campaigns, referrals, coupons and consent.
- Client portal is intended to expose only the client's own booking, payment, JPG selection, album review and delivery records.
- Repeat-customer and referral rewards should only be issued after the qualifying payment/conversion rule is met; exact eligibility and expiry need client confirmation.
- Retention and deletion rules are deliberately left undecided. No automatic deletion window is specified.

## Workflow concepts included
- Client and event booking form with browser validation.
- Quotation builder with package, discount, GST, advance percentage and terms preview.
- Event schedule, crew assignment and founder-owned drag-and-drop gear allocation.
- Studio JPG-only client selection and private CR3 RAW pairing concept.
- Finance distinction between contract value, amount collected and outstanding balance.
- Expense records, approval screens, notifications, automation concepts and audit activity.

## Production requirements not implemented in this frontend
Authentication, server-side RBAC, persistent database, file uploads, CR3/JPG matching, private cloud storage, invoice/PDF generation, payment gateway, WhatsApp/email sending, background jobs, audit persistence and reports must be implemented in a later backend phase.

## Client decisions still required
Selection limits per package, RAW storage and backup approach, gallery access duration, coupon expiry and minimum booking value, referral reward eligibility, payment milestones, GST/invoice rules, retention policy, approval thresholds and notification recipients.
