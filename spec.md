# ShopCraft

## Current State
- Full e-commerce site with homepage, product catalog, cart, checkout, order history
- AdminPage.tsx exists but only has a "Products" section (add, edit, delete products)
- All prices displayed in USD with `$` symbol (stored as cents, e.g. 9999 = $99.99)
- Orders are stored in ShopContext but the admin page cannot view or manage them

## Requested Changes (Diff)

### Add
- Orders tab in the admin page: list all orders, show order ID, customer name, date, total, status
- Ability to change order status from the admin orders tab (e.g. Processing → Shipped → Delivered)
- Tab navigation in AdminPage between "Products" and "Orders"

### Modify
- All currency displays across all pages/components: change from `$` (USD) to `NRS` (Nepali Rupee)
- formatPrice helper in AdminPage and any other place prices are displayed
- Price input label in admin product form: "Price (USD)" → "Price (NRS)"
- Admin product form: price stored as paisa (1/100 NRS), same logic but label updated

### Remove
- Nothing removed

## Implementation Plan
1. Update `formatPrice` utility everywhere to output `NRS X,XXX` format instead of `$X.XX`
2. Update AdminPage.tsx:
   - Add tab state: "products" | "orders"
   - Add tab UI (Products tab, Orders tab with count badge)
   - Add orders tab content: table of all orders from ShopContext with columns: Order ID, Customer, Date, Items, Total, Status, Actions
   - Add inline status change dropdown/select per order row
   - Update price label and formatPrice usage
3. Update other pages that display prices (ProductCard, CartSheet, CheckoutPage, OrdersPage, OrderConfirmationPage) to use NRS format
4. Validate and build
