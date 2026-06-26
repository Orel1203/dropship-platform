# תיעוד API

## URL בסיס
```
http://localhost:5000/api/v1
```

## הזדהות

כל בקשה דורשת טוקן JWT בכותרת:
```
Authorization: Bearer <token>
```

## פורמט תגובה

### תגובת הצלחה
```json
{
  "success": true,
  "data": { ... },
  "message": "הפעולה בוצעה בהצלחה"
}
```

### תגובת שגיאה
```json
{
  "success": false,
  "error": "Error code",
  "message": "הודעת שגיאה"
}
```

## נקודות קצה (Endpoints)

### אימות

#### רישום
```
POST /auth/register

{
  "email": "user@example.com",
  "password": "secure_password",
  "firstName": "יוחנן",
  "lastName": "דו"
}
```

#### התחברות
```
POST /auth/login

{
  "email": "user@example.com",
  "password": "secure_password"
}
```

### חנויות

#### יצירת חנות
```
POST /stores

{
  "name": "החנות שלי",
  "description": "תיאור החנות",
  "domain": "mystore",
  "category": "electronics"
}
```

#### רשימת חנויות
```
GET /stores?page=1&limit=20
```

#### פרטי חנות
```
GET /stores/{storeId}
```

#### עדכון חנות
```
PUT /stores/{storeId}

{
  "name": "שם מעודכן",
  "description": "תיאור מעודכן"
}
```

### מוצרים

#### יצירת מוצר
```
POST /stores/{storeId}/products

{
  "name": "שם המוצר",
  "description": "תיאור המוצר",
  "price": 29.99,
  "cost": 10.00,
  "supplierId": "supplier-id",
  "sku": "SKU-001",
  "category": "אלקטרוניקה"
}
```

#### רשימת מוצרים
```
GET /stores/{storeId}/products?page=1&limit=20&category=אלקטרוניקה
```

#### הגדרת מוצר
```
GET /stores/{storeId}/products/{productId}
```

#### עדכון מוצר
```
PUT /stores/{storeId}/products/{productId}
```

#### מחיקת מוצר
```
DELETE /stores/{storeId}/products/{productId}
```

### הזמנות

#### יצירת הזמנה
```
POST /stores/{storeId}/orders

{
  "items": [
    {"productId": "product-1", "quantity": 2},
    {"productId": "product-2", "quantity": 1}
  ],
  "shippingAddress": { ... },
  "paymentMethod": "card"
}
```

#### רשימת הזמנות
```
GET /stores/{storeId}/orders?status=pending&page=1
```

#### פרטי הזמנה
```
GET /stores/{storeId}/orders/{orderId}
```

#### עדכון סטטוס הזמנה
```
PUT /stores/{storeId}/orders/{orderId}

{
  "status": "processing"
}
```

### מלאי

#### קבלת מלאי
```
GET /stores/{storeId}/inventory/{productId}
```

#### עדכון מלאי
```
PUT /stores/{storeId}/inventory/{productId}

{
  "quantity": 100
}
```

## קודי שגיאה

| קוד | משמעות |
|------|----------|
| 400 | בקשה שגויה |
| 401 | לא מורשה |
| 403 | אסור |
| 404 | לא נמצא |
| 409 | התנגשות |
| 422 | שגיאת ולידציה |
| 500 | שגיאת שרת |

## הגבלת קצב

- 100 בקשות בדקה למשתמשים מאומתים
- 10 בקשות בדקה למשתמשים לא מאומתים

כותרות:
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1234567890
```
