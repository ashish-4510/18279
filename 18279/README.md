# Evaluation Service API

Simple Node.js Express app exposing protected API endpoints under `/evaluation-service`.

## Endpoints

- `GET /evaluation-service/depots`
- `GET /evaluation-service/vehicles`
- `GET /evaluation-service/notifications`

## Authentication

All endpoints require a bearer token header:

```http
Authorization: Bearer <token>
```

Supported token sources:

- `API_TOKEN`
- `ACCESS_TOKEN`

If neither is set, the default fallback token is `testtoken`.

## Setup

```bash
cd c:\Users\sbadh\OneDrive\Desktop\18279\18279
npm install
```

Create a `.env` file or set environment variables before running.

Example:

```bash
set API_TOKEN=uksdWT
npm start
```

or:

```bash
set ACCESS_TOKEN=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
npm start
```

## Test

```bash
npm test
```
