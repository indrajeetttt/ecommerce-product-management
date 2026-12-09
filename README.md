# E-Commerce Product Management Portal

A responsive React + Vite project with a JSON Server mock REST API, product CRUD, admin login, protected admin routes, dashboard summary cards, product availability management, and responsive layouts.

## Requirements

- Node.js and npm
- VS Code (recommended)

## Run the project

1. Extract the project ZIP and open the `ecommerce-product-portal` folder in VS Code.
2. Open a terminal in the same folder as `package.json`.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the mock API in Terminal 1:

   ```bash
   npm run server
   ```

   JSON Server runs at `http://localhost:3001`; product data is stored in `db.json`.

5. Open a second terminal and start React:

   ```bash
   npm run dev
   ```

6. Open the local URL printed by Vite, usually `http://localhost:5173`.

Keep both terminals running while using the app.

## Demo admin login

- Email: `admin@example.com`
- Password: `Admin@123`

Click **Admin Login** in the header. On successful login, the site redirects to the Admin Dashboard. The header then displays Dashboard and Logout. Add, edit, delete, and availability controls are available only after login.

## Routes

- `/` — Home, search and category filtering
- `/products` — Public product catalogue
- `/products/:id` — Product details
- `/login` — Admin login
- `/admin` — Protected admin dashboard
- `/admin/products/add` — Protected Add Product form
- `/admin/products/edit/:id` — Protected Edit Product form

## CRUD API

Base URL: `http://localhost:3001/products`

- `GET /products` — Read products
- `POST /products` — Add a product
- `PUT /products/:id` — Update a product
- `DELETE /products/:id` — Delete a product

The UI refreshes the product list after successful add, update, and delete operations. Product availability is controlled in the admin dashboard or product form; customers can only see the status.

## Important security note

This assignment uses a demo-only frontend login and local-storage token so you can demonstrate the login/logout and protected-route flow. It is not production authentication, and JSON Server does not enforce authorization. A real deployment needs a backend login endpoint, server-issued/validated tokens, and authorization checks on every write API.


## Shopping cart and demo checkout
- The storefront includes 18 sample products with product image URLs.
- Product cards and details include **Add to cart** and **Buy now** actions.
- Cart quantities can be adjusted and items removed; cart data persists in browser localStorage.
- Buy now opens checkout. Checkout is a demo form and does not collect payment or create a real shipment.
- Run the API with `npm run server` and the frontend with `npm run dev` in separate terminals.
