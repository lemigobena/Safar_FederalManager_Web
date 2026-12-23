# Issues for the team to decide

Found while building the Federal Manager web app. Checked on 23 December 2026 against SRS v1.1, SDS v2.0, the UI guide,
the `main` branch of the other web apps, and the two open `Safar_Backend` branches
(`feat/passenger-api-payments-ussd` and `feat/station-operator-api`).

"For now" is what the Federal Manager web app does until the team decides. Fill in **Decision** at the meeting.

## Decide first

These change the database or the shared API, so later work depends on them.

### 1. Which backend branch do we build on?
- The two branches conflict in 23 files, and `main` holds only the project setup.
- The passenger branch uses the real database. The station operator branch keeps its data in memory.
- Neither has a Federal Manager sign-in or endpoints yet.
- **Suggestion:** merge the passenger branch first, then move the station operator work onto it.
- **Decision:**

### 2. Routes have no `stops` in the database
- The SRS `Routes` table lists `stops`. The `Route` model in `contract.prisma` does not have it.
- SDS `updateOfficialFare` takes only a route and a new fare, with no stops and no reason.
- Is `stops` a number, or an ordered list of places?
- **For now:** a number from 0 to 50, editable together with the fare. Every change needs a reason.
- **Decision:**

### 3. The database cannot store flag details or corrections
- The SRS asks for unapproved and missing-data flags, correction notes, and a review note before a flag is cleared.
- `Trip` has only `isFlagged` (yes or no). There is no flag type, status, correction or review note.
- **Suggestion:** add a `TripFlag` table for type and status, and keep notes and corrections in `AuditLog`.
- **Decision:**

### 4. Approval processing time cannot be calculated
- Ministry Report 5 is the average time from arrival or boarding to approval.
- `Approval.decidedAt` exists, but `Trip` has no arrival or boarding time.
- **Suggestion:** save the time when a trip changes to Boarding.
- **Decision:**

### 5. New managers have no password, but the database requires one
- The Figma register screen says the invited person creates a password at first sign-in.
- `RegionalManager.passwordHash` is required, and no invitation or first sign-in step is described in the SRS.
- **Suggestion:** send a one-time setup link or code, and allow an empty password until it is used.
- **Decision:**

### 6. One users table or seven?
- The SRS has one `Users` table with a role, and says a phone is unique per user.
- `contract.prisma` has a separate table for each role, so the same phone can exist in two roles.
- Is that allowed? If so, how does sign-in know which account is meant?
- **Decision:**

### 7. API address: `/api` or `/api/v1`?
- The SRS uses `/api/v1`. Both backend branches and FlowBoard use `/api`.
- **Suggestion:** keep `/api` and correct the SRS.
- **Decision:**

### 8. Nothing in the database protects the audit log yet
- The SRS requires append-only triggers, so that no role can change or delete an entry.
- We found no such trigger on either backend branch.
- **For now:** the Federal Manager web app can only add and read entries.
- **Suggestion:** one shared migration that blocks UPDATE and DELETE on `AuditLog`. Who writes it?
- **Decision:**

## Roles and permissions

### 9. Who can review, correct and clear a flagged trip?
- SRS FR-12 and US-10: a Station Administrator or Ministry Officer reviews the flag and records a note.
- SDS `reviewFlaggedTrips` and `recordCorrection`: station level only. Its Figure 3-10 text says "Station Manager (or higher within scope)".
- Federal Manager Figma screen: read-only.
- **For now:** the Federal Manager can add a follow-up note or clear a flag as a false alarm, always with a note. Only the Station Manager corrects trip data.
- **Decision:**

### 10. "Ministry Officer" and "System Admin" are not in our seven roles
- The SRS role table has seven roles, but several requirements still name Ministry Officer, Station Admin and System Admin.
- **For now:** Ministry Officer is treated as the Federal Manager.
- **Suggestion:** replace the old names in the SRS.
- **Decision:**

### 11. Who creates Regional Managers?
- The SRS allows both the Developer and the Federal Manager. Both web apps have a screen for it.
- Can each of them remove accounts the other created?
- **Decision:**

### 12. Deleting or deactivating accounts
- SRS section 3.5 says removals are soft deletes. Its role table says "delete".
- The Developer web app currently has a Remove button that takes the account off the list.
- **For now:** the Federal Manager web app only deactivates, and can restore.
- **Suggestion:** use Deactivate and Restore in every app.
- **Decision:**

### 13. Is there only one active Regional Manager per region?
- Our Figma error message says so. The SRS does not, and the database allows several.
- **For now:** only one active manager per region, also when restoring an account.
- **Decision:**

### 14. Who manages stations and routes?
- The SRS says the Federal Manager manages "official stations, routes & fares".
- There is no Figma screen for adding stations or routes, and we did not see a FlowBoard task for it.
- **For now:** built from the SRS. The Federal Manager can add, deactivate and restore stations and routes. A station cannot be deactivated while an active route uses it.
- **To decide:** is this the right role and rule, and who adds the Figma screens?
- **Decision:**

### 15. Who registers Station Operators?
- The SRS API table says `operators/register` is for the System Admin only.
- The role table, FR-17 and US-15 say the Station Manager does it.
- **Suggestion:** Station Manager, and correct the API table.
- **Decision:**

## Rules to agree on

### 16. When is a trip "unapproved"?
- The SRS mentions a "departure threshold" without a number. The backend flagging job is still an empty file.
- How many minutes after the planned departure should a trip be flagged?
- **Decision:**

### 17. Which phone numbers are valid?
- The SRS format is `+2519XXXXXXXX`. Safaricom Ethiopia numbers start with `+2517`.
- **For now:** both are accepted.
- **Suggestion:** accept both everywhere and update the SRS.
- **Decision:**

### 18. Sign in with phone, email or both?
- The SRS allows phone or email. The passenger branch accepts phone only, and the station operator branch accepts both.
- **For now:** the Federal Manager signs in with email, as in Figma.
- **Decision:**

### 19. Does Safar set fares?
- SRS section 3.5 says "Safar shall not set fares". The role table says the Federal Manager manages fares.
- **Suggestion:** reword it: the Federal Manager records the official fare, and the system never changes it by itself.
- **Decision:**

### 20. Is there a maximum fare?
- The SRS only says the fare must be above 0.
- **For now:** 10,000 ETB, to catch typing mistakes.
- **Decision:**

### 21. Who creates the PDF reports?
- The SRS API returns JSON, PDF or CSV from the server.
- **For now:** the web app makes the CSV, and the PDF comes from the browser's print window.
- **Suggestion:** keep this, so the server only returns JSON.
- **Decision:**

### 22. Can passengers choose "Pay at Station"?
- The SRS API table says `payments/checkout` accepts "station-pay selection" from a passenger.
- The role table, the payment requirement and its use case all forbid it. The passenger app does not offer it.
- **Suggestion:** keep it forbidden and correct the API table.
- **Decision:**

### 23. Which regions are official?
- Our Figma screens show only nine. That leaves out Dire Dawa, Benishangul-Gumuz, Central Ethiopia, South Ethiopia and South West Ethiopia, so nobody could be registered there.
- **For now:** the Federal Manager web app lists all 14 regions and city administrations.
- **Suggestion:** one shared list, loaded into the `Region` table and used by every app.
- **Decision:**

## Documents to correct

### 24. The technology in the SRS and SDS does not match the project
- They say Next.js. The UI guide and the repositories use Vite + React.
- The SDS says PostgreSQL 16. `docker-compose.yml` uses 18.
- **Decision:**

### 25. Amharic and Afaan Oromo text
- The Federal Manager web text is a draft and needs a fluent speaker's check.
- Should all apps share one agreed word list for terms such as "flagged", "departure" and "station"?
- **Decision:**
