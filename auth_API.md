# Authentication API

Version: 1.0.0

API endpoints for user authentication including login, and logout.

---

## Endpoints

### `POST /auth/login`

Log in a user.

#### Request Body

-   **Content-Type**: `application/json`
-   **Schema**:
    -   `username` (string, required): User's username.
    -   `password` (string, required, format: password): User's password.

#### Responses

-   **200 OK**: Login successful.
    -   **Content-Type**: `application/json`
    -   **Body**:
        ```json
        {
          "user": {
            // User object without password
          },
          "shop": {
            // Shop object related to the user
          },
          "machine": {
            // Machine object related to the user/shop
          },
          "tokens": {
            "access": {
              "token": "string",
              "expires": "date-time"
            },
            "refresh": {
              "token": "string",
              "expires": "date-time"
            }
          }
        }
        ```
-   **400 Bad Request**: Bad request due to invalid input data.
-   **401 Unauthorized**: Unauthorized due to incorrect username or password.
-   **500 Internal Server Error**: Internal server error.

---

### `POST /auth/logout`

Log out a user.

#### Request Body

-   **Content-Type**: `application/json`
-   **Schema**:
    -   `refreshToken` (string, required): The refresh token obtained during login.

#### Responses

-   **204 No Content**: No content, logout successful.
-   **400 Bad Request**: Bad request due to missing refresh token.
-   **404 Not Found**: Refresh token not found.
-   **500 Internal Server Error**: Internal server error. 