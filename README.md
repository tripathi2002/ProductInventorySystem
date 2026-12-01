# Product Inventory System

A small inventory app for managing products and their categories.

- **backend/** – Express 5 REST API backed by MySQL (`mysql2`), with request validation using Joi
- **frontend/** – React + Vite UI for listing, searching, filtering, adding and deleting products
- **DATA/** – MySQL dump with sample data and a Postman collection for the API

## Prerequisites

- Node.js 18 or newer
- MySQL 8

## Database setup

Create the database and import the dump:

```bash
mysql -u root -p -e "CREATE DATABASE PIS"
mysql -u root -p PIS < "DATA/DATABASE/PSI (1).sql"
```

This creates the `products`, `categories` and `product_categories` tables and loads a few sample rows.

## Backend

```bash
cd backend
cp .env.example .env   # then edit the DB credentials if needed
npm install
npm run start:dev      # or: npm start
```

The API runs on `http://localhost:3000` by default.

| Variable              | Description                                              | Default                 |
| --------------------- | -------------------------------------------------------- | ----------------------- |
| `PORT`                | Port the API listens on                                  | `3000`                  |
| `DB_HOST`             | MySQL host                                               | `127.0.0.1`             |
| `DB_USER`             | MySQL user                                               | `root`                  |
| `DB_PASSWORD`         | MySQL password                                           | `root`                  |
| `DB_DATABASE`         | Database name                                            | `PIS`                   |
| `CORS_WHITELIST_URLS` | Comma-separated extra origins allowed to call the API    | `http://localhost:5173` is always allowed |

## Frontend

```bash
cd frontend
npm install
npm run dev
```

Vite serves the app on `http://localhost:5173`. The API base URL is set in `frontend/src/api.js`.

## API

| Method   | Endpoint              | Description |
| -------- | --------------------- | ----------- |
| `GET`    | `/api/products`       | List products. Query params: `page` (default 1), `limit` (1–100, default 10), `search`, `categoryIds` (repeat for multiple) |
| `POST`   | `/api/products`       | Create a product |
| `DELETE` | `/api/products/:id`   | Delete a product |
| `GET`    | `/api/categories`     | List categories |

Example create request body:

```json
{
  "name": "Laptop",
  "description": "15 inch, 16 GB RAM",
  "quantity": 5,
  "categoryIds": [1, 3]
}
```

`name` (2–150 chars), `quantity` (integer ≥ 0) and at least one category id are required.

The Postman collection in `DATA/POSTMAN_COLLECTION` has ready-made requests for these endpoints.
