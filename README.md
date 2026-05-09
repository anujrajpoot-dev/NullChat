# NullChat

A private, self-destructing chat room built with Next.js, Upstash Realtime, Redis, and Elysia.

## Overview

This application lets a user create a temporary chat room and share a room link with a friend. Messages are encrypted on the client using a room-specific key, delivered via Upstash Realtime, and stored in Redis with a short-lived TTL.

Key features:

- Create a secure private chat room
- Real-time messaging with Upstash Realtime
- Room self-destructs automatically after inactivity
- Manual "Destroy Now" option to delete room history immediately
- Client-side message encryption and room-based access control
- Anonymous user identity stored locally

## Tech Stack

- `Next.js 16` (App Router)
- `React 19`
- `TypeScript`
- `Tailwind CSS` v4
- `@upstash/realtime` and `@upstash/redis`
- `Elysia` for lightweight API routing and middleware
- `@tanstack/react-query` for client data fetching
- `date-fns` for timestamp formatting
- `nanoid` for room and message IDs
- `zod` for request validation

## How it Works

1. The lobby page generates or loads an anonymous username from `localStorage`.
2. The user creates a room via the `/api/room/create` endpoint.
3. A unique `roomId` is generated and stored in Redis with a TTL of 10 minutes.
4. Clients connect to the room using Upstash Realtime channels.
5. Messages are encrypted in the browser using a simple XOR-based cipher and the room ID.
6. New messages are broadcast via realtime events and fetched again by connected clients.
7. The room and its messages expire automatically when the TTL reaches zero, or can be destroyed manually.

## Project Structure

- `src/app/page.tsx` - lobby page for room creation and status messages
- `src/app/room/[roomId]/page.tsx` - chat room page with realtime messaging UI
- `src/app/api/[[...slugs]]/route.ts` - Elysia-based backend API for room and message operations
- `src/app/api/[[...slugs]]/auth.ts` - request middleware for room authorization
- `src/lib/realtime.ts` - Upstash realtime schema and event definitions
- `src/lib/realtime-client.ts` - client-side realtime hook
- `src/lib/redis.ts` - Upstash Redis client initialization
- `src/lib/crypto.ts` - simple message encryption/decryption helpers
- `src/lib/client.ts` - treaty API client for typed backend requests
- `src/hooks/use-username.ts` - anonymous username generator and local storage persistence
- `src/components/providers.tsx` - React Query and Realtime providers

## Setup

### Requirements

- Node.js 20+
- npm, yarn, or pnpm
- Upstash Redis account with Realtime enabled

### Environment Variables

Create a `.env.local` file in the project root and set the following values:

```bash
UPSTASH_REDIS_REST_URL=<your-upstash-redis-rest-url>
UPSTASH_REDIS_REST_TOKEN=<your-upstash-redis-rest-token>
```

`@upstash/redis` reads those variables automatically via `Redis.fromEnv()`.

### Install

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for production

```bash
npm run build
npm run start
```

## Scripts

- `npm run dev` — start development server
- `npm run build` — build the Next.js app
- `npm run start` — start production server
- `npm run lint` — run ESLint

## Notes

- The client-side message encryption is implemented with a lightweight XOR cipher and is intended for obfuscation and room-scoped separation, not as a substitute for strong cryptographic protection.
- The room lifecycle uses Redis TTL. If the room expires, the user is redirected back to the lobby with a `ROOM DESTROYED` state.
- The API client in `src/lib/client.ts` currently targets `localhost:3000` for development.

## Possible Improvements

- Add stronger end-to-end encryption with Web Crypto API
- Add room password or invite flow
- Support multiple participants in the same room
- Add message delivery receipts or typing indicators

## License

This repository is currently private and unlicensed.
