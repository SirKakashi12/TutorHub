# TutorHub

A campus peer tutoring mobile application built with **React Native**, **Expo**, and **TypeScript**. TutorHub helps students discover tutoring sessions, book academic support, manage their bookings, and check in at a session location.

> **Course project:** IT 313 – Mobile Programming  
> **Developer:** Jon Christopher P. Belocura

## Features

- **Authentication** – Register, log in, and log out using Supabase Authentication.
- **Browse tutoring sessions** – View available sessions with subject, tutor, category, schedule, room, and description.
- **Search and filter** – Search sessions by subject or tutor and filter by category.
- **Session details and booking** – View session information and submit a booking.
- **Booking form validation** – Student ID must contain exactly 10 digits; the learning topic must contain at least 5 characters.
- **My Bookings** – View and cancel your tutoring bookings.
- **Schedule conflict detection** – Warns when a proposed booking overlaps an existing booking on the same day. Students can go back or choose to book anyway.
- **Location-based check-in** – Uses the device's current location and allows check-in within 200 meters of the session location.
- **Session reminders** – Schedule or cancel a local test reminder notification for a booking.
- **Profile photo** – Choose an image from the gallery, take a photo, or remove the selected photo.
- **Persistent local state** – Zustand with AsyncStorage persists filter and profile-photo URI state.
- **Automated tests** – Jest and React Native Testing Library cover utility functions and selected UI components/screens.

## Technology Stack

| Area | Technology |
| --- | --- |
| Mobile framework | React Native |
| Development platform | Expo |
| Language | TypeScript |
| Navigation | React Navigation (native stack and bottom tabs) |
| Backend and authentication | Supabase |
| Server-state management | TanStack Query |
| Client-state management | Zustand |
| Local persistence | AsyncStorage |
| Device features | Expo ImagePicker, Expo Location, Expo Notifications |
| Testing | Jest, jest-expo, React Native Testing Library |
| CI | GitHub Actions |

## Project Structure

```text
TutorHub/
├── .github/
│   └── workflows/
│       └── ci.yml
├── __tests__/
│   ├── components/
│   ├── screens/
│   └── utils/
├── assets/
├── docs/
├── src/
│   ├── components/    # Reusable UI components
│   ├── context/       # Authentication context
│   ├── data/          # Session data/types used by the app
│   ├── hooks/         # Hooks for sessions, bookings and device features
│   ├── navigation/    # Root stack and bottom-tab navigation
│   ├── screens/       # Application screens
│   ├── services/      # Supabase and feature API functions
│   ├── store/         # Zustand stores
│   ├── types/         # TypeScript types
│   ├── utils/         # Filtering, distance and conflict utilities
│   └── theme.ts
├── supabase/
│   └── schema.sql
├── .env.example
├── App.tsx
├── app.json
├── index.ts
├── jest.setup.ts
├── package.json
└── tsconfig.json
```

## Getting Started

### Prerequisites

Install the following before running the project:

- Node.js (LTS recommended)
- npm
- Expo-compatible Android device or Android emulator
- A Supabase project

### 1. Clone the repository

```bash
git clone https://github.com/SirKakashi12/IT313_Belocura_JonChristopher_TutorHub.git
cd IT313_Belocura_JonChristopher_TutorHub
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure Supabase environment variables

Create a local `.env` file in the project root. Use `.env.example` as the template:

```env
EXPO_PUBLIC_SUPABASE_URL=your_supabase_project_url
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Get these values from your Supabase project's API settings. Use the project's publishable key (or the appropriate anon key if your project still uses the legacy key format).

**Never put a Supabase service-role key or other private secret in an `EXPO_PUBLIC_*` variable or commit it to the repository.** These variables are bundled into the client application.

### 4. Set up the Supabase database

1. Open your Supabase project.
2. Open the SQL Editor.
3. Run the SQL in `supabase/schema.sql`.
4. Confirm that the `sessions` and `bookings` tables were created and that their Row Level Security (RLS) policies are enabled.

The schema seeds sample tutoring sessions. The sessions table is readable by app users, while booking policies restrict authenticated users to their own booking records.

### 5. Start the application

```bash
npx expo start
```

Then:

- Scan the Expo QR code using a compatible development environment, or
- Press `a` to open the app in a running Android emulator.

You can also use the project scripts:

```bash
npm run android
npm run ios
npm run web
```

The iOS command requires a suitable macOS/iOS development environment. Some native device features may require a development build or a physical device; Expo Go support depends on the installed Expo SDK and module configuration.

## Testing and Type Checking

Run the automated test suite:

```bash
npm test
```

Run TypeScript type checking:

```bash
npx tsc --noEmit
```

The repository also includes a GitHub Actions workflow under `.github/workflows/ci.yml` for automated checks.

## Important Implementation Notes

### Schedule conflict detection

The `hasConflict` utility checks whether two sessions:

1. Occur on the same day.
2. Have overlapping time intervals.
3. Are not the same session.

The comparison allows back-to-back sessions. For example, a session ending at 10:00 and another starting at 10:00 do not count as overlapping.

A conflict is presented as a warning during booking. The user can return to the previous screen or explicitly choose **Book anyway**.

### Location check-in

TutorHub requests foreground location permission and calculates the distance between the device's current coordinates and the session's stored coordinates. Check-in is allowed only when the calculated distance is **200 meters or less**.

Location access must be enabled on the device. The feature should be tested on a physical device or an emulator with a configured location.

### Local reminders

The current reminder implementation uses Expo Notifications and AsyncStorage. It schedules a **test notification approximately 10 seconds after it is requested**. It is intended to demonstrate local notification scheduling, not a production appointment-time reminder.

### Profile photo persistence

The selected profile photo URI is stored in the local Zustand store with AsyncStorage persistence. It is not currently uploaded to Supabase Storage, so the photo is local to the device.

## Permissions

Depending on the feature being used, TutorHub may request:

- Photo library access – selecting a profile picture.
- Camera access – taking a profile picture.
- Foreground location access – verifying a tutoring session check-in.
- Notification permission – scheduling local reminders.

Permissions are configured through the Expo plugins in `app.json`.

## Repository

Source code: [IT313_Belocura_JonChristopher_TutorHub](https://github.com/SirKakashi12/IT313_Belocura_JonChristopher_TutorHub)

---

Developed as an academic project for **IT 313 – Mobile Programming**.
