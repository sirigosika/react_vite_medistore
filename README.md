# Medical Store Inventory Management & Billing System

A comprehensive frontend-only React.js application for managing inventory and billing for a medical store.

## Features

### 1. Product Inventory Management
- View all products in a table format
- Track product details: ID, name, QR code, quantity, price, expiry date
- Automatic highlighting of low stock items (quantity < 10)
- Separate view for low stock products

### 2. QR Code Scanner Input
- Simulated QR scanner input field
- Automatic product lookup by QR code value
- Real-time product information display
- Error handling for invalid QR codes

### 3. Billing System
- Add products to bill via QR scanning
- Real-time bill calculation
- Automatic inventory reduction when items are added to bill
- Generate bills with unique Bill ID, date, and time
- Print/download bill functionality (UI ready)

### 4. Customer Payment Types
- **Pay Now**: Immediate payment processing
- **Pay Later (Credit)**: Store customer information and create pending bills
- Customer information form (name, contact number)

### 5. Pending Payments Management
- View all pending credit bills
- Customer details display
- Send reminder functionality (simulated with alerts)
- Mark bills as paid
- Track reminder history

### 6. Dashboard
- Summary statistics:
  - Total products count
  - Low stock items count
  - Pending payments count
  - Total pending amount
- Quick action buttons
- Low stock alerts

## Tech Stack

- **React.js 18.2.0** - UI library
- **React Router 6.20.0** - Routing
- **Context API** - Global state management
- **Tailwind CSS 3.3.6** - Styling
- **localStorage** - Data persistence

## Project Structure

```
projectinv/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Alert.js          # Toast/Alert notifications
│   │   ├── BillItem.js       # Bill item component
│   │   ├── CustomerForm.js   # Customer information form
│   │   ├── Layout.js         # Navigation layout
│   │   ├── ProductTable.js   # Products table display
│   │   └── QRScannerInput.js # QR code input field
│   ├── context/
│   │   ├── BillingContext.js    # Billing state management
│   │   ├── CustomerContext.js   # Customer/pending bills state
│   │   └── InventoryContext.js  # Inventory state management
│   ├── pages/
│   │   ├── Billing.js        # Billing page
│   │   ├── Dashboard.js      # Dashboard page
│   │   ├── Inventory.js      # Inventory page
│   │   └── PendingPayments.js # Pending payments page
│   ├── App.js                # Main app component with routing
│   ├── index.js              # Entry point
│   └── index.css             # Global styles with Tailwind
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## Installation & Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm start
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

The app will open at `http://localhost:3000`

## Usage Guide

### Adding Products to Bill
1. Navigate to **Billing** page
2. Enter or scan QR code value in the input field
3. Product details will appear automatically
4. Enter quantity and click "Add to Bill"
5. Product is added to current bill and inventory is reduced

### Processing Payment
1. After adding items to bill, choose payment option:
   - **Pay Now**: Bill is saved and cleared immediately
   - **Pay Later**: Enter customer details, bill is saved as pending

### Managing Inventory
1. Navigate to **Inventory** page
2. View all products or filter by low stock
3. Products with quantity < 10 are highlighted in red

### Managing Pending Payments
1. Navigate to **Pending Payments** page
2. View all pending credit bills
3. Send reminders to customers (simulated)
4. Mark bills as paid when payment is received

## State Management

The app uses React Context API for global state:

- **InventoryContext**: Manages product inventory, stock updates, QR lookups
- **BillingContext**: Manages current bill, bill history, payment processing
- **CustomerContext**: Manages pending bills, customer information, reminders

All data is persisted to `localStorage` automatically.

## Mock Data

The app comes with sample products pre-loaded:
- Paracetamol 500mg
- Aspirin 100mg
- Antibiotic Capsules
- Cough Syrup 100ml
- Vitamin D3

You can modify the initial data in `src/context/InventoryContext.js`.

## Features Not Implemented (Backend Required)

- Actual QR code scanning (currently text input)
- Real email/SMS reminders
- User authentication
- Multi-user support
- Advanced reporting
- Product expiry alerts
- Supplier management

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This is a frontend-only MVP for demonstration purposes.
