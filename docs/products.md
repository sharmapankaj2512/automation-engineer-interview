# Products

## Use Case

A staff member opens the Inventory Manager and updates a product's stock count. The change is saved to the backend, which immediately broadcasts a `stock-update` event to all connected clients. The Storefront receives this event and updates the product's availability badge in real-time — no page refresh required.

## Inventory Manager

- **URL:** http://localhost:5174
- **Purpose:** Internal tool for updating stock levels
- **Key interactions:**
  - Displays all products with current stock counts
  - Staff enters a new stock value and clicks Save
  - The save triggers `POST /products/:id/stock`

## Storefront

- **URL:** http://localhost:5173
- **Purpose:** Customer-facing product catalog
- **Key interactions:**
  - Loads products on page open
  - Listens for `stock-update` WebSocket events
  - Updates the availability badge instantly when stock changes

## Products (seed data)

| ID | Name                 | Initial Stock |
|----|----------------------|---------------|
| 1  | Wireless Headphones  | 10            |
| 2  | USB-C Cable          | 0             |
