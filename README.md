# Safar_FederalManager_Web

Part of the **Safar** Intercity Transportation Coordination and Departure Management System (Group 15).

The Federal Manager:

- registers, suspends and activates Regional Managers (a region can have several)
- sees an overview and reports for every region, including trips between regions
- never sees single stations, vehicles, drivers or trips

Fares, routes and flagged trips belong to the Station Manager portal.

## Run it

1. Start [Safar_Backend](https://github.com/lemigobena/Safar_Backend) and load its demo data (`npm run seed:unified`).
2. Copy `.env.example` to `.env.local` if the backend is not on `http://localhost:3000`.
3. `npm install`, then `npm run dev`.

The demo sign-in is listed in the backend's README.
