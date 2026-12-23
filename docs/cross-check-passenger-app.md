# Cross-check: Safar_Passenger_Mobile (FE-137, FE-138)

Checked `main` at commit `d4b26f1` on 23 December 2026, on a separate copy. No code was changed. For Misganaw to review.

## Result

| Check | Result |
|---|---|
| No "Pay at Station" option | Pass. Only Telebirr and CBE Birr are offered |
| 2+2 seat map with an aisle | Pass |
| `*842#` banner | Pass. Shown on Login, Search and Trip Details |
| QR ticket | Pass. The code is drawn on the ticket |
| Existing tests | Pass. 26 passed, 1 skipped (it needs a running backend) |
| Small phones and larger text | Pass. 7 screens in 3 languages at 360 px, 320 px and 1.3x text, no overflow |
| `flutter analyze` | No errors. 35 notices, all the same: `package:flutter/material.dart` is deprecated in the Flutter version used for this check |
| English, Amharic, Afaan Oromo | Needs fixes, see below |

## To fix

1. **Checkout always says "Today"**, even for a trip on another date: `payment_screen.dart:337`.
2. **English text that does not change with the language:**
   - `trip_details_screen.dart:115,120,128`: Vehicle, Available, Distance
   - `trip_model.dart:78`: Coach, Minibus
   - `search_trips_screen.dart:178,233,345,374`: Any, Today, Any origin, Any destination
   - `request_trip_screen.dart:321`: 1 Seat, 2 Seats
   - `payment_screen.dart:189,190,337,338,498`: payment messages, Today, Seat
   - `offline_ticket_view.dart:79` and `seat_selection_screen.dart:510`: Seat
   - `login_screen.dart:178`: password recovery message
   - `app_router.dart:322`: cancel ticket question
   - `ussd_fallback_sheet.dart:243`: Start New Session
   - `api_client.dart:68,128,187` and `trip_service.dart:181,223`: connection messages
3. **Extra "1." in the Amharic search heading:** `app_strings.dart:167`.
4. **Title cut off on Request a Trip** at 360 px in English and Amharic. A shorter title would fit: `app_strings.dart:204`.

## Not checked

A real phone, the live backend, scanning the QR code, a full USSD session, and a side-by-side comparison with the passenger Figma screens.
