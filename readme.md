# Express POS API

## Role Flow

1. Start MongoDB and run the API:

```bash
npm run dev
```

2. Create the first admin. This endpoint only works when the database has no users:

```http
POST /api/auth/setup
Content-Type: application/json

{
  "name": "Admin",
  "email": "admin@example.com",
  "password": "123456"
}
```

3. Login:

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "123456"
}
```

Use the returned token on protected routes:

```http
Authorization: Bearer <token>
```

4. Admin creates cashiers:

```http
POST /api/auth/register
Authorization: Bearer <admin-token>
Content-Type: application/json

{
  "name": "Cashier",
  "email": "cashier@example.com",
  "password": "123456",
  "role": "cashier"
}
```

## Permissions

- Admin: manage users, manage products, view all sales, view reports, create sales.
- Cashier: view products, create sales, view a sale by ID.

## Main Endpoints

### Auth

- `POST /api/auth/setup` create first admin only
- `POST /api/auth/login` login
- `GET /api/auth/me` current user
- `POST /api/auth/register` admin creates user

### Users

- `GET /api/users` admin only
- `GET /api/users/:id` admin only
- `POST /api/users` admin only
- `PUT /api/users/:id` admin only
- `DELETE /api/users/:id` admin only

### Products

- `GET /api/products` admin and cashier
- `GET /api/products/:id` admin and cashier
- `POST /api/products` admin only
- `PUT /api/products/:id` admin only
- `DELETE /api/products/:id` admin only

Example product:

```json
{
  "name": "Coca Cola",
  "sku": "COCA-001",
  "price": 20,
  "stock": 50
}
```

### Sales

- `POST /api/sales` admin and cashier
- `GET /api/sales` admin only
- `GET /api/sales/:id` admin and cashier

Example sale:

```json
{
  "items": [
    {
      "product": "PRODUCT_ID",
      "quantity": 2
    }
  ],
  "discount": 0,
  "tax": 0,
  "paymentMethod": "cash",
  "paidAmount": 100
}
```

### Reports

Admin only:

- `GET /api/reports/sales-summary`
- `GET /api/reports/top-products?limit=5`
- `GET /api/reports/low-stock?threshold=5`


PORT=3000

MONGO_URI=mongodb://localhost:27017/POS
JWT_SECRET=change-this-secret
