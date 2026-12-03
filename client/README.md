# Bookroom client

React frontend for the library catalogue assignment.

## Run locally

1. Start the NestJS API from `api/` with `npm run start:dev`.
2. In `client/`, install dependencies with `npm install`.
3. Confirm `client/.env` has `VITE_API_URL=http://localhost:3000` (or the URL of your API).
4. Run `npm run dev` and open the local URL printed by Vite.

The client uses the public `GET /books`, `GET /genres`, and `GET /spaces` endpoints, plus `GET /books/:id` for the detail route. Book search and genre filtering are sent to the API; pagination follows the API response. The sort control sorts the visible page by title or author. Sign-in and registration use `/auth/login` and `/auth/register`; authenticated space bookings are submitted to `POST /spaces/bookings`.

Run `npm run build` to produce the production bundle in `dist/`.
