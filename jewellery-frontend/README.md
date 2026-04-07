# Jewellery E-Commerce Frontend

This is a production-ready, fully responsive jewellery e-commerce website frontend built with React, Vite, and Tailwind CSS.

## Tech Stack

- **Framework:** React.js (Vite)
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Routing:** React Router DOM
- **State Management:** Context API
- **API Client:** Axios

## Features

- **Luxury Design:** Gold-themed premium UI.
- **Fully Responsive:** Optimized for Mobile, Tablet, and Desktop.
- **E-Commerce Flow:** Product listing, detailed view, wishlist, cart, and checkout.
- **Admin Dashboard:** Overview of sales, inventory alerts, and management.
- **JWT Auth:** Secure authentication with backend integration.
- **Performance:** Lazy loading and code splitting.

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn

## How to Run

1.  Navigate to the project directory:
    ```bash
    cd jewellery-frontend
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Update the API base URL in `src/services/api.js` if your backend is running on a different port.

4.  Start the development server:
    ```bash
    npm run dev
    ```

5.  The application will be running on `http://localhost:5173`.

## Admin Access

The admin dashboard can be accessed at `/admin`. In a production environment, this is protected by role-based authentication.
