# Coffee R Us - E-Commerce Admin Portal

A simple, beginner-friendly e-commerce admin portal for managing a coffee store. Built with React, React Router, and featuring a responsive design.

## Features

- **Home/Landing Page**: Displays store information and locations
- **Shop Page**: Browse all coffee products with search functionality
- **Admin Portal**: Add, edit, and delete products
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Search Functionality**: Dynamically filter products by name, description, or origin
- **Form Validation**: User-friendly error messages for form submissions
- **State Management**: Uses React hooks (useState, useEffect, useCallback, useMemo) and custom hooks
- **Client-side Routing**: Navigate between pages using React Router

## Project Structure

```
src/
├── components/
│   ├── Navigation.jsx
│   ├── ProductCard.jsx
│   ├── ProductForm.jsx
│   └── SearchBar.jsx
├── hooks/
│   └── useCoffeeData.js
├── pages/
│   ├── Home.jsx
│   ├── Shop.jsx
│   └── AdminPortal.jsx
├── styles/
├── tests/
├── utils/
│   └── api.js
├── App.jsx
└── main.jsx
```

## Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Steps

1. **Install dependencies**:

```bash
npm install
```

2. **Start the development server**:

```bash
npm run dev
```

3. **Set up a mock API server** (required for full functionality):
   You need to run a JSON server to provide the backend data. In a new terminal, run:

```bash
npx json-server --watch db.json --port 3000
```

This will:

- Watch the `db.json` file for changes
- Run on `http://localhost:3000`
- Automatically handle GET, POST, PATCH, DELETE requests

4. **Open your browser** and navigate to `http://localhost:5173` (or the port shown in terminal)

## How to Use

### Home Page

- View store name and description
- See available store locations
- Click "Start Shopping" to navigate to the shop

### Shop Page

- Browse all available coffee products
- Use the search box to filter by:
  - Coffee name
  - Description
  - Origin
- Search is case-insensitive and works in real-time

### Admin Portal

- **View Products**: See all products in a grid
- **Add Product**: Click "+ Add New Product" button
  - Fill in name, description, origin, and price
  - Price must be greater than 0
  - All fields are required
- **Edit Product**: Click "Edit" on any product card to modify it
- **Delete Product**: Click "Delete" to remove a product (with confirmation)

## Key Technologies

- **React 19**: UI framework
- **React Router v7**: Client-side routing
- **Vite**: Fast build tool and dev server
- **Vitest**: Unit testing framework
- **React Testing Library**: Component testing utilities
- **JSON Server**: Mock backend server
- **CSS3**: Styling with responsive design

## Custom Hook: `useCoffeeData`

A custom React hook that manages all coffee data operations:

```javascript
const {
  coffees, // Array of all coffee products
  loading, // Loading state
  error, // Error message if any
  fetchCoffees, // Function to refresh data
  addCoffee, // Function to add new product
  editCoffee, // Function to update product
  removeCoffee, // Function to delete product
} = useCoffeeData();
```

## API Functions

All API functions are in `src/utils/api.js`:

- `getCoffees()` - Fetch all products
- `getCoffeeById(id)` - Fetch single product
- `createCoffee(data)` - Add new product
- `updateCoffee(id, data)` - Update product
- `deleteCoffee(id)` - Delete product
- `getStoreInfo()` - Fetch store information

## Running Tests

Run the test suite:

```bash
npm run test
```

Tests cover:

- **SearchBar**: Input changes and display
- **ProductCard**: Product data rendering and callbacks
- **ProductForm**: Form validation, submission, and editing

## Building for Production

Build the project:

```bash
npm build
```

Preview the production build:

```bash
npm run preview
```
