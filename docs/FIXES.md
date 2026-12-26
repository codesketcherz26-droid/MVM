# Fixes in this version

## Client portal: studio-internal details removed
| Before | Now |
|---|---|
| Dashboard showed "Studio snapshot", ALL clients' upcoming events, booking pipeline with other clients' values | Client sees only own functions, own payments, own to-do list |
| "Action centre": crew assignment pending, link to Crew Assignment | Removed. Shows only "Choose photos" and "Balance due" |
| Event Details showed assigned crew, gear, "Assign crew" button | Client version: date, time, venue, package, balance only |
| Coupons page listed every customer's codes (ARJUN2500, PRIYA2500...) | Only own code + own reward status. Referred friend's name hidden |
| Photo selection text mentioned CR3 / asset IDs | Client-friendly text. Added Select all, Clear, Save draft, Submit (locks selection), remaining count |
| Hard-coded totals | Totals calculated from the client's own bookings (Wedding + Engagement) |

## Staff leaks fixed
- Staff dashboard no longer shows booking values / paid amounts.
- Staff Event Details shows schedule info (date, reporting time, crew size, equipment count), not money. No "Assign crew" button.
- Staff Notifications now show own assignment updates, not the studio audit log.

## Duplicate pages removed
| Role | Was identical | Now |
|---|---|---|
| Founder | Finance Overview = Revenue & Payments | Overview = totals + expense categories. Revenue & Payments = client payment tracker |
| Founder / Admin | Reports = Notifications = Audit Log | Three separate pages (report list, business alerts, audit log) |
| Staff | Editing Queue = Album Tasks | Separate. Shoot Uploads page added (was falling back to dashboard) |
| Client | Gallery & Album = Downloads | Separate: progress/approval vs files and documents |
| All | Dashboard listed the same events twice (Upcoming + Pipeline table) | Pipeline now groups bookings by stage |

## Other
- A role can no longer open a page that is not in its own sidebar (for example Manager reaching Founder finance by a shortcut button).
- Role-specific shortcut buttons on the dashboard (Review crew, Open payments, View photos) only show for roles that can open them.
- Added sample engagement (MVM-021) for the client so "photo selection open" is consistent with dates (wedding is 28 Dec, still upcoming).
- Fixed a crash risk in Profit by Event (expense list now matches the 6 sample events).
- Added missing React keys (console warnings).

## Still demo only
Hiding pages here is not security. The backend must filter every client query by client_id and every staff query by assignment.
