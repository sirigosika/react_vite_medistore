# Component Architecture Explanation

## Overview
This Medical Store Inventory Management & Billing System is built with React.js using functional components, hooks, and Context API for state management. All data is persisted using localStorage.

## Main Components

### 1. Context Providers (State Management)

#### InventoryContext (`src/context/InventoryContext.js`)
- **Purpose**: Manages product inventory state
- **Key Functions**:
  - `findProductByQR(qrCode)`: Finds product by QR code value
  - `updateProductQuantity(productId, quantityToReduce)`: Reduces product stock
  - `addProduct(product)`: Adds new product to inventory
  - `getLowStockProducts()`: Returns products with quantity < 10
- **Data Persistence**: Automatically saves to localStorage on changes

#### BillingContext (`src/context/BillingContext.js`)
- **Purpose**: Manages billing state and bill history
- **Key Functions**:
  - `addToBill(product, quantity)`: Adds product to current bill
  - `removeFromBill(productId)`: Removes item from bill
  - `updateBillItemQuantity(productId, newQuantity)`: Updates item quantity
  - `getGrandTotal()`: Calculates total bill amount
  - `saveBill(paymentType, customerInfo)`: Saves bill and clears current bill
- **Data Persistence**: Saves current bill and bill history to localStorage

#### CustomerContext (`src/context/CustomerContext.js`)
- **Purpose**: Manages pending credit bills and customer information
- **Key Functions**:
  - `addPendingBill(bill)`: Adds bill to pending payments
  - `markBillAsPaid(billId)`: Marks bill as paid
  - `sendReminder(billId)`: Simulates sending reminder (updates timestamp)
  - `getTotalPendingAmount()`: Calculates total pending amount
- **Data Persistence**: Saves pending bills to localStorage

### 2. Reusable Components

#### Alert (`src/components/Alert.js`)
- **Purpose**: Toast/notification component for user feedback
- **Props**:
  - `message`: Alert message text
  - `type`: 'success', 'error', 'warning', 'info'
  - `duration`: Auto-close time in milliseconds
  - `onClose`: Callback when alert closes
- **Features**: Auto-dismiss, manual close button, styled by type

#### QRScannerInput (`src/components/QRScannerInput.js`)
- **Purpose**: Simulates QR code scanner input
- **Props**:
  - `onProductFound(product)`: Callback when product is found
  - `onProductNotFound(qrValue)`: Callback when product not found
- **Features**: Auto-search on Enter key, blur detection, clears after successful scan

#### ProductTable (`src/components/ProductTable.js`)
- **Purpose**: Displays products in table format
- **Props**:
  - `products`: Array of product objects
  - `showLowStockOnly`: Boolean to filter low stock items
- **Features**: Highlights low stock items (red background), responsive table

#### BillItem (`src/components/BillItem.js`)
- **Purpose**: Displays single item in current bill
- **Props**:
  - `item`: Bill item object
  - `onRemove(productId)`: Callback to remove item
  - `onQuantityChange(productId, newQuantity)`: Callback when quantity changes
- **Features**: Editable quantity, shows price breakdown, remove button

#### CustomerForm (`src/components/CustomerForm.js`)
- **Purpose**: Collects customer information for credit bills
- **Props**:
  - `onSubmit(customerInfo)`: Callback with customer data
  - `onCancel()`: Callback to cancel form
- **Fields**: Customer name, contact number (both required)

#### Layout (`src/components/Layout.js`)
- **Purpose**: Provides navigation and consistent page layout
- **Features**: Responsive navigation bar, active route highlighting, mobile menu

### 3. Pages

#### Dashboard (`src/pages/Dashboard.js`)
- **Purpose**: Overview page with statistics and quick actions
- **Displays**:
  - Total products count
  - Low stock items count
  - Pending payments count
  - Total pending amount
- **Features**: Clickable stat cards, low stock alert banner, quick action buttons

#### Inventory (`src/pages/Inventory.js`)
- **Purpose**: Product inventory management
- **Features**:
  - Tabbed view (All Products / Low Stock)
  - Product table with highlighting
  - Low stock indicator
- **Data Source**: InventoryContext

#### Billing (`src/pages/Billing.js`)
- **Purpose**: Main billing interface
- **Features**:
  - QR code scanning input
  - Product selection and quantity entry
  - Current bill display with item management
  - Payment options (Pay Now / Pay Later)
  - Customer form for credit bills
  - Print bill functionality
- **Logic**:
  - Automatically reduces inventory when items added to bill
  - Restores inventory when items removed or bill cleared
  - Validates stock availability before adding/updating

#### PendingPayments (`src/pages/PendingPayments.js`)
- **Purpose**: Manage pending credit bills
- **Features**:
  - List of all pending bills
  - Customer information display
  - Send reminder button (simulated)
  - Mark as paid functionality
  - Summary statistics
- **Data Source**: CustomerContext

### 4. App Structure

#### App.js (`src/App.js`)
- **Purpose**: Main application component
- **Responsibilities**:
  - Sets up React Router
  - Wraps app with all Context Providers
  - Defines routes for all pages
  - Provides Layout wrapper

## Data Flow

### Adding Product to Bill:
1. User enters QR code → `QRScannerInput`
2. `QRScannerInput` calls `findProductByQR()` from `InventoryContext`
3. Product found → `handleProductFound()` in `Billing` page
4. User enters quantity → `handleAddToBill()`
5. `addToBill()` called → updates `BillingContext`
6. `updateProductQuantity()` called → reduces inventory in `InventoryContext`
7. Both contexts save to localStorage

### Processing Payment:
1. User clicks "Pay Now" or "Pay Later"
2. If "Pay Later" → show `CustomerForm`
3. User submits customer info → `handleCustomerSubmit()`
4. `saveBill()` called → saves to `BillingContext` and clears current bill
5. If credit → `addPendingBill()` called → saves to `CustomerContext`
6. All contexts persist to localStorage

### Updating Bill Item Quantity:
1. User changes quantity in `BillItem`
2. `onQuantityChange()` callback triggered
3. Check available stock (current inventory + quantity already in bill)
4. If valid → update bill item and adjust inventory
5. If invalid → show error alert

## Key Design Decisions

1. **Context API over Redux**: Simpler state management for this MVP, easier to understand
2. **localStorage Persistence**: No backend needed, data persists across sessions
3. **Automatic Inventory Updates**: Inventory reduces immediately when added to bill (real-time)
4. **Inventory Restoration**: When items removed or bill cleared, inventory is restored
5. **QR Code Simulation**: Text input simulates scanner (can be replaced with actual scanner API)
6. **Reminder Simulation**: Uses alerts/toasts (can be replaced with actual SMS/email service)

## State Management Pattern

- **Global State**: Context API for shared state (inventory, bills, customers)
- **Local State**: useState for component-specific state (forms, UI toggles, alerts)
- **Persistence**: useEffect hooks in contexts save to localStorage on every change
- **Data Loading**: Contexts load from localStorage on initialization

## Future Enhancements (Backend Integration)

1. Replace localStorage with API calls
2. Add user authentication
3. Real QR code scanning (camera API)
4. Email/SMS reminder service
5. Advanced reporting and analytics
6. Multi-store support
7. Supplier management
8. Expiry date alerts
9. Barcode support
10. Receipt generation (PDF)
