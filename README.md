# Black-Organisations-Youth-BOY-
Gm Black Organisations Youth-BOY governance app. Coordination and monitoring app
BOY Governance Platform — Development Foundation
Version: 0.1.0 (starter foundation)
Organisation: Black Organisations Youth (BOY)
Pilot: Emfuleni Local Municipality / Sedibeng District, Gauteng
Clients: Web (Next.js) and Android (Expo / React Native)
Backend: NestJS + Prisma + PostgreSQL/PostGIS
What this repository contains
apps/api: NestJS API foundation with authentication, scoped access checks, incidents and health endpoint.
apps/web: Next.js web portal foundation.
apps/mobile: Expo React Native Android foundation.
database: PostgreSQL initialisation, including PostGIS.
docs: architecture, permissions, deployment and implementation notes.
This is a development starter, not a deployed production service. Before public launch, complete the security checklist in docs/SECURITY_AND_LAUNCH.md, configure real secrets, run migrations, test permissions and arrange hosting.
Prerequisites
Node.js 20 LTS or later
npm 10+
Docker Desktop / Docker Engine with Compose
Android Studio for local Android emulator/device testing (mobile app)
Git
Quick start: database
cp .env.example .env
docker compose up -d postgres
The local database is exposed on localhost:5432. The default credentials are for local development only. Change them before any shared or hosted deployment.
API setup
cd apps/api
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run start:dev
API default: http://localhost:4000/api/v1
Health check: http://localhost:4000/api/v1/health
Web setup
In another terminal:
cd apps/web
npm install
npm run dev
Web default: http://localhost:3000
Android setup
cd apps/mobile
npm install
npx expo start
Press a to open an Android emulator, or scan the QR code with Expo Go where supported.
Set EXPO_PUBLIC_API_URL to the API address reachable from the Android device. For an Android emulator, the host machine is commonly reachable at http://10.0.2.2:4000/api/v1; a physical phone needs the computer's LAN IP and both devices on the same network.
Environment variables
See .env.example. Never commit real passwords, signing keys, production tokens or personal information.
Important design rules
Treat reports as submissions until verified.
Keep community allegations, verified observations, official institutional responses and confirmed outcomes distinct.
Municipal users must not edit BOY monitoring findings.
Public users must only see records explicitly approved for publication.
Every sensitive change must be attributable to a user and recorded in an audit trail.
Access must be scoped to the user's organisation and geographic assignment.
Never store identity documents or sensitive personal data unless there is a documented lawful purpose and appropriate controls.
Project status
The foundation provides starter code and schema design. It does not yet include a complete production-ready identity provider, full password reset/MFA journey, all governance modules, production hosting, verified municipal datasets or a Play Store release.
