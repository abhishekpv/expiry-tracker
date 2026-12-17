# API Documentation

## Base URL

- **Local development:** `http://localhost:3000/api/v1`
- **Production (Vercel):** `https://<your-vercel-domain>/api/v1`

## Conventions

- All responses use `application/json`.
- Success responses include `"status": "success"`.
- Error responses conform to `ApiErrorResponse` from `@expiry-tracker/shared`:

```json
{
  "status": "error",
  "message": "Human-readable error description",
  "code": "ERROR_CODE"
}
```

## Endpoints

### Health Check

- **Method & Path:** `GET /api/v1/health`
- **Authentication:** None
- **Description:** Verifies that the Express backend is running and reachable.

#### Response (`200 OK`)

```json
{
  "status": "success",
  "message": "Backend is running"
}
```
