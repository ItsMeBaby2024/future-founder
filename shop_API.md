# Shop API Documentation

## Overview

The Shop API provides endpoints for managing shop information in the XOXO Cocktail system. This API is used by both `ADMIN`for retrieving and updating shop details.

---

## Endpoints

### 1. Get All Shops

Retrieves a list of all shops. This endpoint is intended for administrative purposes.

**Endpoint:** `GET /admin/shops`

**Authentication:** Required (refresh token)
**Roles:** `ADMIN`

**Response:**

**Success (200 OK):**
```json
[
  {
    "id": "string (UUID)",
    "name": "string",
    "userId": "string (UUID)"
  }
]
```

**Response Fields:**

| Field | Type | Description |
|-------|------|-------------|
| `id` | UUID | Unique identifier for the shop |
| `name` | String | Name of the shop |
| `userId` | UUID | Unique identifier of the user who owns the shop |

**Error Responses:**

- `401 Unauthorized`: Missing or invalid authentication token
- `403 Forbidden`: User does not have the `ADMIN` role
- `500 Internal Server Error`: Server-side error

---

