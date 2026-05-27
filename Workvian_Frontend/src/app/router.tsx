import { createBrowserRouter } from "react-router-dom";
import Landing from "@/modules/landing/pages/Landing";
import Login from "@/modules/auth/pages/Login";
import Register from "@/modules/auth/pages/Register";
import CompanyDashboard from "@/modules/company/pages/Dashboard";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Landing />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
  {
    path: "/company/dashboard",
    element: <CompanyDashboard />,
  }
]);