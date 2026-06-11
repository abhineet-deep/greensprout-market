# 🌱 GreenSprout Market

GreenSprout Market is a premium, full-stack organic grocery store web application. It features a responsive React single-page frontend styled with a hand-tailored Vanilla CSS design system, coupled with a Node.js Express backend API server that persists data locally using a JSON file database.

## 🚀 Key Features

- **Dynamic Catalog View**: Browse local farm products, search by keyword, filter by categories (Vegetables, Fruits, Dairy, Bakery, Snacks, Beverages), and sort by price or rating.
- **Micro-Animations & Rich Aesthetics**: Floating organic hero badges, custom image scaling, category chips transitions, and active HSL-tailored Dark/Light theme switching.
- **Glassmorphic Shopping Cart Sidebar**: Interactive cart management (add, adjust quantity, delete) with a progress indicator showing how close the customer is to unlocking free delivery ($35 limit).
- **Multi-step Checkout Flow**: Secure simulated shipping form validation, card details confirmation, and clean order confirmation pages with estimated delivery target timelines.
- **Admin & Stats Dashboard Panel**:
  - **Inventory CRUD Manager**: Real-time product table permitting adding, editing, and deleting items.
  - **Customer Order Tracker**: Overview table detailing billing, shipping address, contents, order totals, and status state controls (Pending, Processing, Shipped, Delivered).
  - **Aggregate Store Analytics**: High-level statistical indicators (revenue totals, order quantities, inventory stock count, low stock warnings) and sales distribution bar-charts grouped by category.

---

## 🛠️ Technology Stack

- **Frontend**: [React.js](https://react.dev/) + [Vite](https://vite.dev/)
- **Backend API**: [Node.js](https://nodejs.org/) + [Express.js](https://expressjs.com/) + [CORS](https://github.com/expressjs/cors)
- **Database**: Local JSON file storage (`server/db.json`)
- **Styling**: Handcrafted Vanilla CSS (Responsive Flexbox & CSS Grid layouts)

---

## 🏃 Getting Started

### 1. Install Project Dependencies
Run the following command in the root folder of the project to download all frontend and backend node modules:
```bash
npm install
```

### 2. Start the Development Servers (Frontend + Backend)
To run both the React Vite frontend and the Express backend simultaneously in a single terminal (using `concurrently`), execute:
```bash
npm run dev:all
```
- The **Frontend Store website** will load at: `http://localhost:5173/`
- The **Backend API server** will run at: `http://localhost:3001/`

### 3. Separate Server Invocation Commands
If you prefer running them in separate terminal windows:
* To run the **Vite frontend only**:
  ```bash
  npm run dev
  ```
* To run the **Express backend server only**:
  ```bash
  npm run server
  ```
