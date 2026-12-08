import { createBrowserRouter } from "react-router";
import { Home } from "./pages/Home";
import { Restaurant } from "./pages/Restaurant";
import { Cart } from "./pages/Cart";
import { Profile } from "./pages/Profile";
import { CourierDashboard } from "./pages/CourierDashboard";
import { AdminPanel } from "./pages/AdminPanel";
import { Login } from "./pages/Login";
import { Signup } from "./pages/Signup";
import { Favorites } from "./pages/Favorites";
import { OrderTracking } from "./pages/OrderTracking";
import { Layout } from "./components/Layout";
import { ProtectedRoute } from "./components/ProtectedRoute";

export const router = createBrowserRouter([
  {
    path: "/login",
    Component: Login,
  },
  {
    path: "/signup",
    Component: Signup,
  },
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "restaurant/:id", Component: Restaurant },
      { path: "cart", Component: Cart },
      { path: "favorites", Component: Favorites },
      { path: "order/:orderId", Component: OrderTracking },
      {
        path: "profile",
        element: (
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        )
      },
      { 
        path: "courier", 
        element: (
          <ProtectedRoute allowedRoles={['courier', 'admin']}>
            <CourierDashboard />
          </ProtectedRoute>
        )
      },
      { 
        path: "admin", 
        element: (
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminPanel />
          </ProtectedRoute>
        )
      },
    ],
  },
]);