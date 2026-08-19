# checkout-api

Acme's payment checkout API. Express + Postgres + Redis; Stripe for payments,
SendGrid for receipt emails.

## Local setup
1. `npm install`
2. `cp .env.example .env` and fill in every value (see comments per key)
3. `docker run -d -p 5432:5432 -e POSTGRES_PASSWORD=acme postgres:16` + redis
4. `npm run dev`
