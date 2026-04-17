
# Get Recipes for Admin

This endpoint retrieves a list of recipes for a specific shop, intended for administration purposes.

**URL** : `/recipe/admin`

**Method** : `GET`

**Auth required** : API Key

## Query Parameters

| Parameter | Type   | Description                                   |
| :-------- | :----- | :-------------------------------------------- |
| `shopName`| String | **Required**. The name of the shop to get recipes for. |
| `apiKey`  | String | **Required**. The API key for authentication. |

**Example URL** : `/recipe/admin?shopName=Main%20Street%20Bar&apiKey=AznzTNuLmVtnFcFfCEiNolg7Uc3piUJUtXurwg2ZbVjfeYSxIqqUpxOptFLWww2G`

## Success Response

**Code** : `200 OK`

**Content examples**

```json
{
    "recipes": [
        {
            "id": "c3f8e5f8-8f5a-4f5a-8b0e-3e4c9f1a2b1c",
            "name": "Mojito",
            "description": "A classic Cuban highball.",
            "ice": true,
            "mixingMethod": "Shake",
            "hidden": false,
            "glassId": "d4e8e5f8-8f5a-4f5a-8b0e-3e4c9f1a2b1c",
            "garnishId": "e5f8e5f8-8f5a-4f5a-8b0e-3e4c9f1a2b1c",
            "image": "mojito.jpg",
            "type": "BASE",
            "customised": false,
            "shopId": null,
            "userId": null,
            "layeringSequence": null,
            "recipeImage": {
                "id": "f6g8e5f8-8f5a-4f5a-8b0e-3e4c9f1a2b1c",
                "recipeId": "c3f8e5f8-8f5a-4f5a-8b0e-3e4c9f1a2b1c",
                "imageKey": "recipe-images/mojito.jpg",
                "createdAt": "2023-01-01T12:00:00.000Z",
                "updatedAt": "2023-01-01T12:00:00.000Z",
                "imageUrl": "https://s3.amazonaws.com/your-bucket/recipe-images/mojito.jpg?AWSAccessKeyId=..."
            },
            "garnish": {
                "id": "e5f8e5f8-8f5a-4f5a-8b0e-3e4c9f1a2b1c",
                "name": "Mint sprig"
            },
            "glass": {
                "id": "d4e8e5f8-8f5a-4f5a-8b0e-3e4c9f1a2b1c",
                "name": "Collins glass"
            },
            "recipeIngredient": [
                {
                    "id": "a1b2c3d4-e5f6-g7h8-i9j0-k1l2m3n4o5p6",
                    "value": 50,
                    "ingredientId": "b2c3d4e5-f6g7-h8i9-j0k1-l2m3n4o5p6q7",
                    "recipeId": "c3f8e5f8-8f5a-4f5a-8b0e-3e4c9f1a2b1c",
                    "name": "White Rum",
                    "isCustom": false,
                    "ingredient": {
                        "id": "b2c3d4e5-f6g7-h8i9-j0k1-l2m3n4o5p6q7",
                        "name": "White Rum",
                        "alcohol_content": 40
                    }
                }
            ]
        }
    ],
    "total": 1,
    "cocktails": 1,
    "mocktails": 0
}
```

## Error Response

**Code** : `401 Unauthorized`

**Content** :

```json
{
    "message": "Invalid API Key. Please provide a valid API Key"
}
```

**Condition** : This error is returned if the `apiKey` is missing or invalid.

---

**Code** : `404 Not Found`

**Content** :

```json
{
    "message": "Shop not found"
}
```

**Condition** : This error can be returned if the provided `shopName` does not exist in the database. (This is a potential error, the actual behavior might be an empty recipe list).

