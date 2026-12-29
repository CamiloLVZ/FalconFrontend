# Falcon Airlines — Flight Booking Frontend

Frontend web application for the Falcon Airlines flight reservation system, a fictional airline company. It consumes the [Falcon Booking API](https://github.com/CamiloLVZ/falcon-booking-api) end-to-end, covering the full passenger booking journey and an internal admin panel for airline operations.

This project was built primarily to validate and exercise the backend API in a realistic, complete client — from public flight search and booking to authenticated admin management. It is not the focus of the author's technical specialization (backend development), but was built with real structure and production concerns rather than as a throwaway prototype.

## Project Overview

The frontend covers two distinct experiences:

**Public / passenger flow**

- Flight search and browsing
- Seat selection and booking (consuming the backend's atomic pay-to-reserve flow)
- Reservation management (view, modify, cancel)
- Self check-in with boarding pass display
- QR-based boarding pass validation (camera scanning)
- User authentication and profile

**Admin panel**

- Airport, route, and aircraft type management
- Flight generation controls
- Passenger and reservation oversight
- Check-in and boarding operations
- User and role management

## Architecture

The codebase mirrors the backend's **Package by Feature** philosophy rather than organizing purely by technical layer (components/pages/services scattered separately). This was a deliberate choice for consistency across both repositories and for the same reason it was chosen in the backend: high cohesion, and a folder structure that reflects what the application does, not just what framework it uses.

- **`admin/features/`** — one folder per business domain (aircraft, airports, boarding, checkin, flightGeneration, flights, passengers, reservations, routes, users), each with its own components, pages, services, and types
- **`auth/`** — authentication as a self-contained module: context/provider, route guards (`RequireAuth`, `RequireAdmin`), token utilities, and login/password-reset UI
- **`pages/`** — top-level public passenger-facing routes (booking, flights, check-in, boarding, reservation management, user profile)
- **`components/common/`** — shared UI: layout chrome, error/loading states, and the server wakeup gate (see below)
- **`api/`** — a single configured Axios instance as the HTTP boundary to the backend

## Highlights

- **Server Wakeup Gate**: a dedicated health-check gate component verifies backend readiness and displays an informative loading state during cold starts or maintenance windows, communicating infrastructure state honestly rather than leaving the user on a broken UI.
- **JWT-based auth on the client**: token decoding and expiration handling (`jwt-decode`), with route guards restricting admin routes to authenticated admin users.
- **QR boarding pass scanning**: camera-based QR validation (`html5-qrcode`) for the check-in/boarding flow, consuming the backend's boarding pass validation endpoint.
- **Feature-organized admin panel**: nine independent admin domains, each isolated with its own services and types, making it straightforward to extend without touching unrelated features.
- **Unified CI/CD with AWS OIDC**: single GitHub Actions workflow (`.github/workflows/frontend-ci-cd.yml`) running `Lint` → `Build` → `Deploy` to **Amazon S3 + CloudFront** via OIDC (zero static AWS keys), plus a backup Vercel deployment.

## Tech Stack

- React 19
- TypeScript
- Vite 8
- React Router 7
- Tailwind CSS 4
- Axios
- jwt-decode
- html5-qrcode
- pnpm
- ESLint
- GitHub Actions (CI/CD + AWS OIDC)
- Amazon S3 & Amazon CloudFront (primary hosting & CDN)
- Cloudflare DNS
- Vercel (backup hosting)

## Environment Variables

```
VITE_API_URL=<backend API base URL>
```

- `.env.development` points to a local backend instance (`http://localhost:8080/api`)
- `.env.production` points to the deployed API (`https://api.falconbooking.org/api`)

## How to Run

Prerequisites: Node.js 22+ and pnpm.

```bash
# Install dependencies
pnpm install

# Start the dev server
pnpm dev

# Type-check and build for production
pnpm build

# Preview the production build locally
pnpm preview

# Lint
pnpm run lint
```

By default, the app expects the backend API to be reachable at the URL configured in `VITE_API_URL`. To run against the full stack locally, start the [backend](https://github.com/CamiloLVZ/falcon-booking-api) first.

## CI/CD

The project uses a unified **GitHub Actions** workflow (`.github/workflows/frontend-ci-cd.yml`):

- **Lint & Build:** runs on every push and pull request to `main` / `develop` — installs dependencies with `pnpm`, runs ESLint, and builds the production bundle.
- **Deploy (on `main`):** authenticates to AWS via **OIDC** (`aws-actions/configure-aws-credentials`), syncs the `dist/` bundle to the private **Amazon S3** bucket, invalidates the **Amazon CloudFront** cache, and triggers a backup deployment on Vercel.

## Cloud Infrastructure (AWS)

The production frontend and backend run on **AWS (`us-east-2`)**, with core edge, DNS, and security resources managed as Infrastructure as Code in [**falcon-infra**](https://github.com/CamiloLVZ/falcon-infra) (Terraform `>= 1.10`):

- **Static Hosting & CDN (`falconbooking.org`, `www.falconbooking.org`):** Built assets are stored in a **private Amazon S3 bucket** (`falcon-booking-frontend`, all public access blocked) and served globally through **Amazon CloudFront** using Origin Access Control (OAC), an ACM TLS certificate (`TLSv1.2_2025`), and custom `403`/`404` → `/index.html` error routing for SPA client-side navigation.
- **DNS & Backend Routing:** **Cloudflare DNS** handles root/www CNAME flattening (DNS-only) to CloudFront and delegates `api.falconbooking.org` via NS records to **Amazon Route 53**, pointing to an **EC2 `t3.micro`** instance (Caddy HTTPS + Dockerized Spring Boot) backed by a **private Amazon RDS PostgreSQL 17.7** database.

## Live Demo

The application is deployed and publicly accessible, sharing a custom domain with the backend:

| Service            | URL                                                                                                   |
| ------------------ | ----------------------------------------------------------------------------------------------------- |
| Frontend           | [falconbooking.org](https://falconbooking.org) / [www.falconbooking.org](https://www.falconbooking.org) |
| Backend API        | [api.falconbooking.org](https://api.falconbooking.org)                                                |
| Backend Swagger UI | [api.falconbooking.org/api/swagger-ui/index.html](https://api.falconbooking.org/api/swagger-ui/index.html) |

## Related Repositories

- **Backend API:** [github.com/CamiloLVZ/falcon-booking-api](https://github.com/CamiloLVZ/falcon-booking-api) — Java 21 / Spring Boot 3, PostgreSQL, Flyway, Testcontainers, Docker, GitHub Actions CI/CD.
- **Infrastructure (IaC):** [github.com/CamiloLVZ/falcon-infra](https://github.com/CamiloLVZ/falcon-infra) — Terraform definitions for AWS S3 + CloudFront, Route 53 DNS, and EC2/RDS Security Groups.

This project is for educational and portfolio purposes.

## Author

Juan Camilo Londoño Velasquez
Backend Developer (Java / Spring Boot) — this frontend was built to exercise and demonstrate the backend API end-to-end.
