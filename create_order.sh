#!/bin/bash
###############################################################################
# create_order.sh
#
# This script authenticates as a shop owner and creates a comprehensive order
# using the XOXO Beverages API (Mode B — inline recipe creation).
#
# Flow:
#   1. POST /auth/login          → get refresh token, userId, shopId, shopName
#   2. GET  /theme/:shopId/selected → get themeId
#   3. GET  /recipe/admin         → (optional) list recipes to pick a recipeId
#   4. POST /order/comprehensive  → create order (Mode B: inline recipe)
#
# Usage: bash create_order.sh
###############################################################################

set -euo pipefail

# ─── Configuration ───────────────────────────────────────────────────────────
BASE_URL="https://dev-api.xoxobeverages.xyz/v1"
API_KEY="AznzTNuLmVtnFcFfCEiNolg7Uc3piUJUtXurwg2ZbVjfeYSxIqqUpxOptFLWww2G"
USERNAME="xoxorental05"
PASSWORD="A12345678"

# ─── Helper ──────────────────────────────────────────────────────────────────
pretty() { python3 -m json.tool 2>/dev/null || cat; }

echo "============================================"
echo "  XOXO Beverages — Create Order Script"
echo "============================================"
echo ""

# ─── Step 1: Login ───────────────────────────────────────────────────────────
echo ">>> Step 1: Logging in as '${USERNAME}' ..."

LOGIN_RESPONSE=$(curl -s -w "\n%{http_code}" -X POST "${BASE_URL}/auth/login" \
  -H "Content-Type: application/json" \
  -d "{
    \"username\": \"${USERNAME}\",
    \"password\": \"${PASSWORD}\"
  }")

HTTP_CODE=$(echo "$LOGIN_RESPONSE" | tail -1)
LOGIN_BODY=$(echo "$LOGIN_RESPONSE" | sed '$d')

if [ "$HTTP_CODE" != "200" ]; then
  echo "ERROR: Login failed (HTTP ${HTTP_CODE})"
  echo "$LOGIN_BODY" | pretty
  exit 1
fi

echo "Login successful! (HTTP ${HTTP_CODE})"

# Extract tokens and IDs
REFRESH_TOKEN=$(echo "$LOGIN_BODY" | python3 -c "import sys,json; print(json.load(sys.stdin)['tokens']['refresh']['token'])")
ACCESS_TOKEN=$(echo "$LOGIN_BODY"  | python3 -c "import sys,json; print(json.load(sys.stdin)['tokens']['access']['token'])")
USER_ID=$(echo "$LOGIN_BODY"       | python3 -c "import sys,json; print(json.load(sys.stdin)['user']['id'])")
SHOP_ID=$(echo "$LOGIN_BODY"       | python3 -c "import sys,json; print(json.load(sys.stdin)['shop']['id'])")
SHOP_NAME=$(echo "$LOGIN_BODY"     | python3 -c "import sys,json; print(json.load(sys.stdin)['shop']['name'])")

echo "  User ID   : ${USER_ID}"
echo "  Shop ID   : ${SHOP_ID}"
echo "  Shop Name : ${SHOP_NAME}"
echo ""

# ─── Step 2: Get Selected Theme ─────────────────────────────────────────────
echo ">>> Step 2: Fetching selected theme for shop '${SHOP_NAME}' ..."

THEME_RESPONSE=$(curl -s -w "\n%{http_code}" -X GET "${BASE_URL}/theme/${SHOP_ID}/selected" \
  -H "Authorization: Bearer ${REFRESH_TOKEN}" \
  -H "Content-Type: application/json")

HTTP_CODE=$(echo "$THEME_RESPONSE" | tail -1)
THEME_BODY=$(echo "$THEME_RESPONSE" | sed '$d')

if [ "$HTTP_CODE" != "200" ]; then
  echo "ERROR: Failed to get theme (HTTP ${HTTP_CODE})"
  echo "$THEME_BODY" | pretty
  exit 1
fi

THEME_ID=$(echo "$THEME_BODY" | python3 -c "import sys,json; print(json.load(sys.stdin)['id'])")
THEME_NAME=$(echo "$THEME_BODY" | python3 -c "import sys,json; print(json.load(sys.stdin)['name'])")

echo "  Theme ID   : ${THEME_ID}"
echo "  Theme Name : ${THEME_NAME}"
echo ""

# ─── Step 3 (Optional): List Recipes ────────────────────────────────────────
echo ">>> Step 3 (optional): Listing available recipes for reference ..."

RECIPE_RESPONSE=$(curl -s -w "\n%{http_code}" -X GET \
  "${BASE_URL}/recipe/admin?shopName=$(python3 -c "import urllib.parse; print(urllib.parse.quote('${SHOP_NAME}'))")&apiKey=${API_KEY}")

HTTP_CODE=$(echo "$RECIPE_RESPONSE" | tail -1)
RECIPE_BODY=$(echo "$RECIPE_RESPONSE" | sed '$d')

if [ "$HTTP_CODE" = "200" ]; then
  RECIPE_COUNT=$(echo "$RECIPE_BODY" | python3 -c "import sys,json; print(json.load(sys.stdin).get('total', 0))")
  echo "  Found ${RECIPE_COUNT} recipe(s) in shop."
else
  echo "  WARNING: Could not fetch recipes (HTTP ${HTTP_CODE}). Continuing anyway..."
fi
echo ""

# ─── Step 4: Create Comprehensive Order (Mode B — Inline Custom Recipe) ─────
echo ">>> Step 4: Creating comprehensive order (Mode B — inline custom recipe) ..."
echo "  Drink name: customizeddrinks"

ORDER_PAYLOAD=$(cat <<EOF
{
  "userId": "${USER_ID}",
  "themeId": "${THEME_ID}",
  "shopId": "${SHOP_ID}",
  "glassName": "collins glass",
  "size": "sizeM",
  "quantity": 1,
  "volume": 150,
  "status": "PENDING",
  "OrderName": "Louis",
  "name": "customizeddrinks2",
  "description": "A custom cocktail created for xoxorental05",
  "ice": true,
  "customised": true,
  "mixingMethod": "VM",
  "glassId": "05d227ce-dcb4-4b19-a2ad-8b0178d4eda5",
  "garnishId": "dd2a2e95-e75b-457b-b5f5-671178b9cd74",
  "ingredients": [
    { "id": "baec2496-db98-41be-9fda-ea00d3c946bc", "name": "vodka", "value": 2 },
    { "id": "6a63c017-1e25-4888-a203-7b01a63e9a39", "name": "pineapple juice", "value": 1.5 },
    { "id": "d9ddfc6c-7d97-4420-9ad1-99dd91aec100", "name": "lime juice", "value": 0.5 },
    { "id": "ec30af79-90f9-4352-8167-e4efbc25ae93", "name": "sugar syrup", "value": 0.8 }
  ]
}
EOF
)

echo ""
echo "--- Request Payload ---"
echo "$ORDER_PAYLOAD" | pretty
echo "-----------------------"
echo ""

ORDER_RESPONSE=$(curl -s -w "\n%{http_code}" -X POST "${BASE_URL}/order/comprehensive" \
  -H "Authorization: Bearer ${REFRESH_TOKEN}" \
  -H "Content-Type: application/json" \
  -d "$ORDER_PAYLOAD")

HTTP_CODE=$(echo "$ORDER_RESPONSE" | tail -1)
ORDER_BODY=$(echo "$ORDER_RESPONSE" | sed '$d')

echo "HTTP Status: ${HTTP_CODE}"
echo ""

if [ "$HTTP_CODE" = "201" ]; then
  echo "============================================"
  echo "  ORDER CREATED SUCCESSFULLY!"
  echo "============================================"
  echo ""
  echo "$ORDER_BODY" | pretty
  echo ""

  # Extract key fields from response
  ORDER_ID=$(echo "$ORDER_BODY"    | python3 -c "import sys,json; print(json.load(sys.stdin).get('orderId','N/A'))")
  DISPLAY_ID=$(echo "$ORDER_BODY"  | python3 -c "import sys,json; print(json.load(sys.stdin).get('displayId','N/A'))")
  ORDER_NUM=$(echo "$ORDER_BODY"   | python3 -c "import sys,json; print(json.load(sys.stdin).get('orderNumber','N/A'))")
  MACHINE_STR=$(echo "$ORDER_BODY" | python3 -c "import sys,json; print(json.load(sys.stdin).get('machineString','N/A'))")

  echo "--- Summary ---"
  echo "  Order ID      : ${ORDER_ID}"
  echo "  Display ID    : ${DISPLAY_ID}"
  echo "  Order Number  : ${ORDER_NUM}"
  echo "  Machine String: ${MACHINE_STR}"
  echo "---------------"
else
  echo "============================================"
  echo "  ORDER CREATION FAILED (HTTP ${HTTP_CODE})"
  echo "============================================"
  echo ""
  echo "$ORDER_BODY" | pretty
fi

echo ""
echo "Done."
