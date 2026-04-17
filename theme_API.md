# Theme API Documentation

## Overview

The Theme API provides endpoints for managing themes in the XOXO Cocktail system. Themes define the slot configuration for a cocktail machine, determining which ingredients are real (dispensed by the machine) and which are virtual (added manually).

**Authentication:** Bearer Token (JWT) required for all endpoints

**Supported Roles:**
- `SHOP_OWNER`
- `ADMIN`

---

## Endpoints

### 1. Get Selected Theme for a Shop

Retrieves the currently active (selected) theme for a specific shop.

**Endpoint:** `GET /theme/:shopId/selected`

**Authentication:** Required(refresh token)
**Roles:** `SHOP_OWNER`, `ADMIN`

**URL Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `shopId`  | UUID | Yes      | The ID of the shop to get the selected theme for |

**Response:**

**Success (200 OK):**
```json
{
  "id": "string (UUID)",
  "name": "string",
  "totalSlots": "number",
  "realSlots": "number",
  "virtualSlots": "number",
  "selected": true,
  "shopId": "string (UUID)"
}
```
*If no theme is selected for the shop, the response body will be `null`.*

**Response Fields:**

| Field        | Type    | Description |
|--------------|---------|-------------|
| `id`         | UUID    | Unique identifier for the theme |
| `name`       | String  | Name of the theme |
| `totalSlots` | Number  | Total number of slots defined by the theme |
| `realSlots`  | Number  | Number of real slots (machine-dispensed ingredients) |
| `virtualSlots`| Number | Number of virtual slots (manually added ingredients) |
| `selected`   | Boolean | Indicates if the theme is currently active (will always be `true`) |
| `shopId`     | UUID    | The ID of the shop this theme belongs to |

**Error Responses:**

- `401 Unauthorized`: Missing or invalid authentication token
- `403 Forbidden`: User does not have the required role
- `404 Not Found`: The shop with the specified `shopId` does not exist or has no selected theme
- `500 Internal Server Error`: Server-side error


## Error Handling

All error responses follow this format:

```json
{
  "message": "string",
  "statusCode": "number",
  "timestamp": "string (ISO date)"
}
```
---
