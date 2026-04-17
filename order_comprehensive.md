# Comprehensive Order API Documentation

## Overview

The Comprehensive Order API provides a unified endpoint for creating cocktail orders with full control over recipe sourcing, display identity, and machine triggering. It supports two modes: using an existing recipe by ID, or creating a new recipe inline within the same request.

**Base URL:** `/order`

**Authentication:** Bearer Token (refresh token)

**Supported Roles:**
- `SHOP_OWNER`: Can create orders for their assigned shop
- `ADMIN`: Can create orders across all shops

---

## Endpoint

### Create Comprehensive Order

**Endpoint:** `POST /order/comprehensive`

**Authentication:** Required (`SHOP_OWNER` or `ADMIN`)

> **Note:** The `shopId` is resolved automatically from the authenticated user's shop context — it does not need to be included in the request body.

---

### Request Body

#### Mode A — Use Existing Recipe (provide `recipeId`)

```json
{
  "userId": "5c3c3dc4-d0f9-4820-ae0c-514cf2fa747a",
  "recipeId": "a1b2c3d4-...",
  "themeId": "13653b4d-4db7-45d0-a015-a7c8483c262f",
  "glassName": "rock glass",
  "size": "sizeM",
  "quantity": 1,
  "volume": 150,
  "status": "COMPLETED",
  "OrderName": "Louis"
}
```

#### Mode B — Create New Recipe Inline (omit `recipeId`)

```json
{
  "userId": "5c3c3dc4-d0f9-4820-ae0c-514cf2fa747a",
  "themeId": "13653b4d-4db7-45d0-a015-a7c8483c262f",
  "glassName": "rock glass",
  "size": "sizeM",
  "quantity": 1,
  "volume": 150,
  "status": "COMPLETED",
  "OrderName": "Louis",
  "name": "Rainbow Riot",
  "description": "A vibrant layered cocktail with vodka base",
  "ice": true,
  "mixingMethod": "VM",
  "glassId": "fa85fa06-cd65-49ea-8cba-139821476fca",
  "garnishId": "55a99147-7640-45ca-8096-8de5d7b79137",
  "ingredients": [
    { "id": "baec2496-db98-41be-9fda-ea00d3c946bc", "name": "vodka", "value": 4 },
    { "id": "ec30af79-90f9-4352-8167-e4efbc25ae93", "name": "sugar syrup", "value": 1 }
  ]
}
```

---

### Request Parameters

#### Always Required

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `userId` | UUID | Yes | ID of the user placing the order |
| `themeId` | UUID | Yes | ID of the theme that defines the machine's slot configuration |
| `glassName` | String | Yes | Name of the glass to use (matched against the shop's glass inventory) |
| `size` | Enum | Yes | Glass size: `sizeS`, `sizeM`, `sizeL` || `status` | Enum | Yes | Order status: `PENDING`, `COMPLETED` |
#### Conditional — Recipe Sourcing

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `recipeId` | UUID | No | ID of an existing recipe. When provided, all recipe fields below are ignored |
| `name` | String | Required if no `recipeId` | Recipe name |
| `mixingMethod` | Enum | Required if no `recipeId` | Mixing method: `VM` (Stirred), `SM` (Shaken), `LS` (Layered) |
| `glassId` | UUID | Required if no `recipeId` | ID of the glass type for the recipe |
| `ice` | Boolean | Required if no `recipeId` | Whether the drink includes ice |
| `ingredients` | Array | Required if no `recipeId` | Ingredient list (minimum 1 item) |
| `garnishId` | UUID | No | ID of garnish to use |
| `description` | String | No | Recipe description |

#### Ingredient Object

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | UUID | Yes | Ingredient ID |
| `name` | String | Yes | Ingredient name |
| `value` | Number | Yes | Portion value (0–5) |

#### Optional

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `quantity` | Number | No | Number of drinks (default: `1`) |
| `volume` | Number | No | Volume in ml. Required only if `glassName` cannot be found in the shop's glass inventory; otherwise the glass size value (`sizeS`/`sizeM`/`sizeL`) is used automatically. If both are absent the request will fail with a 400 error |
| `OrderName` | String | No | Display name prefix used to generate `displayId` (e.g. `"Louis"` → `"Louis-0042"`). If omitted, `displayId` is `null` |

---

### Response

**Success (201 Created):**

```json
{
  "orderId": "d4e5f6a7-...",
  "orderNumber": 42,
  "displayId": "Louis-0042",
  "status": "COMPLETED",
  "size": "M",
  "quantity": 1,
  "machineString": "MC;VM;250,0,800,1;0,0,0,0;...",
  "recipe": {
    "id": "a1b2c3d4-...",
    "name": "Rainbow Riot",
    "description": "A vibrant layered cocktail with vodka base",
    "mixingMethod": "VM",
    "ice": true,
    "glass": {
      "id": "fa85fa06-...",
      "name": "rock glass"
    },
    "garnish": {
      "id": "55a99147-...",
      "name": "lime wedge"
    },
    "ingredients": [
      { "ingredientId": "baec2496-...", "name": "vodka", "value": 4 },
      { "ingredientId": "ec30af79-...", "name": "sugar syrup", "value": 1 }
    ]
  },
  "glasswareParams": {
    "graspAmount": 100,
    "accelerationBreakPoint": 20,
    "saturatedPoint": 60,
    "decelerationPoint": 80,
    "initialSpeed": 10,
    "saturatedSpeed": 50,
    "finalSpeed": 5
  },
  "createdAt": "2026-03-03T10:00:00.000Z"
}
```

### Response Fields

| Field | Type | Description |
|-------|------|-------------|
| `orderId` | UUID | ID of the created order record |
| `orderNumber` | Number | Auto-incremented order sequence number |
| `displayId` | String \| null | Human-readable ID (e.g. `"Louis-0042"`). `null` if `OrderName` was not provided |
| `status` | Enum | Status of the created order |
| `size` | String | Display size used: `S`, `M`, or `L` |
| `quantity` | Number | Number of drinks ordered |
| `machineString` | String | Full machine command string sent to the cocktail machine |
| `recipe.id` | UUID | ID of the recipe used or created |
| `recipe.name` | String | Recipe name |
| `recipe.description` | String \| null | Recipe description |
| `recipe.mixingMethod` | Enum | `VM`, `SM`, or `LS` |
| `recipe.ice` | Boolean | Whether ice is included |
| `recipe.glass` | Object | Glass ID and name |
| `recipe.garnish` | Object \| null | Garnish ID and name, or `null` |
| `recipe.ingredients` | Array | List of ingredients with `ingredientId`, `name`, and `value` |
| `glasswareParams` | Object | Glass-specific mechanical parameters for machine operation |
| `createdAt` | ISO Date | Timestamp of order creation |

---

### Machine Trigger (Socket)

When `status` is `COMPLETED`, the server automatically emits a `fixed_order_generation_server` socket event to the machine associated with the authenticated user's shop. The event payload includes the `machineString`, machine parameters, glassware params, `displayId`, and `orderId`.

No additional action is required from the client to trigger the machine.

---

## Validation Rules

### Route-Level (400 returned before reaching the service)

| Rule | Condition |
|------|-----------|
| `themeId` must be a valid UUID | Always |
| `glassName` must be a non-empty string | Always |
| `size` must be `sizeS`, `sizeM`, or `sizeL` | Always |
| `userId` must be a valid UUID | Always |
| `status` must be one of `PENDING`, `IN_PROGRESS`, `COMPLETED`, `CANCELLED` | Always |
| `recipeId` must be a valid UUID if provided | When present |
| `name`, `mixingMethod`, `glassId`, `ice`, `ingredients` are required | Only when `recipeId` is **absent** |
| `ingredients` must contain at least 1 item | Only when `recipeId` is **absent** |

### Service-Level (safety net for programmatic calls)

| Rule | Error |
|------|-------|
| `themeId` missing | `400 themeId is required` |
| `glassName` missing | `400 glassName is required` |
| `size` missing | `400 size is required` |
| Neither `recipeId` nor `name` provided | `400 Either recipeId or full recipe data (...) is required` |

---

## Error Responses

| Status | Description |
|--------|-------------|
| `400 Bad Request` | Missing or invalid request parameters (see Validation Rules above) |
| `401 Unauthorized` | Missing or invalid authentication token |
| `403 Forbidden` | Insufficient role permissions |
| `404 Not Found` | Recipe, theme, glass, or garnish not found |
| `500 Internal Server Error` | Unexpected server error |

All error responses follow this format:

```json
{
  "code": 400,
  "message": "glassName is required"
}
```

---

## Enums Reference

### Order Status
```
PENDING    - Order is waiting to be processed
IN_PROGRESS - Order is currently being prepared
COMPLETED  - Order has been completed (triggers machine socket event)
CANCELLED  - Order has been cancelled
```

### Mixing Method
```
VM - Stirred (Vortex Mix)
SM - Shaken (Shake Mix)
LS - Layered (Layer Sequence)
```

### Glass Size
```
sizeS - Small
sizeM - Medium
sizeL - Large
```

---

## Theme ID Usage

The `themeId` defines the machine's current slot configuration:

1. **Slot Classification**: Determines which ingredients are dispensed by the machine (`REAL` slots) vs. added manually by staff (`VIRTUAL` slots)
2. **Smart Distribution**: For ingredients mapped to multiple slots, volume is distributed evenly across all matching slots (except in `LS` mode, where only the last matching slot is used)
3. **Machine String Generation**: The slot-to-ingredient mapping drives the 16-segment machine command string
