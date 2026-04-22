# Glossary

**Inventory Manager**
Internal admin web app (port 5174). Used by staff to update product stock counts.

**Storefront**
Public-facing web app (port 5173). Displays products with live availability badges.

**Backend Server**
Express + Socket.io API (port 3001). Stores products in memory, serves REST endpoints, and broadcasts real-time events.

**stock-update event**
A WebSocket event emitted by the server whenever a product's stock is changed. Payload: `{ productId: number, stock: number }`. The Storefront listens for this event to update badges without a page reload.

**availability badge**
A UI element on the Storefront (`data-testid="availability-badge-{id}"`) that displays `In Stock` when `stock > 0` and `Out of Stock` when `stock === 0`.
