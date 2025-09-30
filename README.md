# SRM Smart Campus Event Hub

A React + TypeScript application for discovering, organizing, and managing events across the SRM smart campus. It provides role-based dashboards, rich event workflows (creation, approval, registration, waitlist, QR verification), and analytics for organizers and admins.

## Key Features

- **Event discovery and browsing**
  - Rich cards with date, time, venue, tags, and capacity
  - Quick view via `EventDetailsModal`
  - Calendar view to visualize events by day/week/month

- **Advanced filtering and search**
  - `FilterSidebar` for categories, date ranges, price/free, capacity, and more
  - Combined text search with multi-select filters

- **Registration and waitlist**
  - One-click registration from event details
  - Automatic capacity checks and waitlisting
  - `RegistrationSuccessModal` and `WaitlistSuccessModal` for user feedback

- **QR-based tickets and check-in**
  - QR code generation via `QRCode`
  - Intended for door scanning/check-in workflows

- **Event creation and management**
  - `EventFormModal` for creating and editing events
  - `ManageableEventCard` for organizer/admin operations (publish, close, archive)
  - Conflict detection (time/venue overlaps) with `ConflictResolutionModal`

- **Notifications and promotions**
  - `PromotionNotificationModal` for boosting visibility and sharing

- **Role-aware experience**
  - `UserSwitcher` to toggle between roles (Student, Organizer, Admin)
  - Dedicated pages: `AdminDashboardPage`, `OrganizerDashboardPage`, `OrganizerAnalyticsPage`

- **Theme and accessibility**
  - `ThemeSwitcher` for light/dark modes
  - Consistent layout with `Header`

- **Analytics and insights**
  - Organizer analytics for registrations, attendance, capacity usage, and trends

## Project Structure

```
hooks/
  useCountdown.ts              # Reusable countdown hook for time-bound UI (e.g., sales/registration)

components/
  ConflictResolutionModal.tsx  # Handles overlapping time/venue conflicts when creating/editing events
  EventCard.tsx                # Event preview card for listings
  EventDetailsModal.tsx        # In-depth event details and CTA (register/waitlist)
  EventFormModal.tsx           # Create/edit event form with validation
  FilterSidebar.tsx            # Filters and search panel
  Header.tsx                   # Top navigation and brand
  ManageableEventCard.tsx      # Organizer/admin controls for each event
  PromotionNotificationModal.tsx # Promote/share event
  QRCode.tsx                   # Ticket/entry QR generation
  RegistrationSuccessModal.tsx # Post-registration feedback
  ThemeSwitcher.tsx            # Light/dark theme toggle
  UserSwitcher.tsx             # Quickly simulate/view different roles
  WaitlistSuccessModal.tsx     # Post-waitlist feedback

pages/
  AdminDashboardPage.tsx       # Admin overview: approvals, compliance, system health
  CalendarPage.tsx             # Calendar-based event exploration
  DashboardPage.tsx            # Student/general user dashboard
  LoginPage.tsx                # Authentication entry point
  OrganizerAnalyticsPage.tsx   # Organizer KPIs and charts
  OrganizerDashboardPage.tsx   # Organizer workspace for event lifecycle
  RegistrationsPage.tsx        # Registration management (lists, exports, status)
```

## Pages Overview

- **DashboardPage**: Default landing for attendees; shows featured and recommended events, quick filters, and upcoming items.
- **CalendarPage**: Browse by date. Switch views, filter by tags/organizers, and open details or register.
- **RegistrationsPage**: View owned registrations, cancel, or show QR for entry; for organizers, inspect registrant lists.
- **OrganizerDashboardPage**: Create/edit events, manage status (draft/published/closed), inspect conflicts, and promote events.
- **OrganizerAnalyticsPage**: Track engagement and capacity usage. Identify top-performing events and time windows.
- **AdminDashboardPage**: Moderate events (approval/rejection), oversee platform-level policies, and ensure scheduling integrity.
- **LoginPage**: Sign in/out flows and role assignment.

## Components & Hook Highlights

- **EventCard / ManageableEventCard**: Two views of event information—one attendee-focused, one management-focused.
- **EventFormModal**: Schema-driven form with validation; captures core fields like title, description, venue, capacity, schedule, and tags.
- **EventDetailsModal**: Full information display with CTAs for registration/waitlisting and links to share or promote.
- **ConflictResolutionModal**: Presents found conflicts (time/venue overlaps) and suggests alternative slots.
- **FilterSidebar**: Modular filter controls; easily extendable for new dimensions (e.g., department, audience type).
- **QRCode**: Generates scannable codes for check-in flows; pairs with door-staff apps/scanners.
- **UserSwitcher**: Quickly emulate different access levels in development; ensures UI is role-aware.
- **ThemeSwitcher**: Persisted theme preference with accessible contrast.
- **useCountdown**: Utility hook for deadlines (e.g., registration closing soon) that updates UI on intervals.

## Core Flows

1. **Create an event**
   - Organizer opens `EventFormModal` → fills details → conflict check runs → event saved as Draft → publish.

2. **Discover and register**
   - Attendee browses `DashboardPage` or `CalendarPage` → opens `EventDetailsModal` → `Register` → sees `RegistrationSuccessModal`. If full, offered waitlist (`WaitlistSuccessModal`).

3. **Check-in with QR**
   - Attendee opens ticket → `QRCode` displayed → scanned at venue for entry logging.

4. **Monitor analytics**
   - Organizer reviews `OrganizerAnalyticsPage` for conversions, attendance, capacity usage.

## Tech Notes

- Built with **React** and **TypeScript** (`.tsx` components/pages)
- Modular UI components and modal-driven workflows
- Role-aware rendering via `UserSwitcher` and dedicated pages

## Getting Started (Local)

> Note: Commands below reflect a typical React/TypeScript setup. Adjust to your package scripts if they differ.

1. Clone the repository and install dependencies:
   - `npm install` or `yarn install`
2. Run in development mode:
   - `npm run dev` (or `npm start`, depending on scripts)
3. Build for production:
   - `npm run build`
4. Serve production build:
   - `npm run start`

## Configuration

- Environment variables (if any) should be placed in a local `.env` file. Typical keys might include API endpoints or analytics tokens.
- Ensure time zone and locale settings match campus requirements for accurate scheduling.

## Contributing

1. Create a feature branch: `git checkout -b feat/your-feature`
2. Commit with clear messages: `git commit -m "feat: add XYZ"`
3. Open a Pull Request with a concise description and screenshots if UI changes are included.

## Roadmap Ideas

- Ticket scanning app integration and attendance reconciliation
- ICS export and calendar sync (Google/Outlook)
- Push notifications and email reminders
- Accessibility audits and localization

## License

This project is for SRM Smart Campus use. Add a license file or statement as appropriate.
