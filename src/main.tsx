import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./Layout";
import Book from "pages/client/Book";
import About from "pages/client/About";
import Login from "pages/client/auth/Login";
import Register from "pages/client/auth/Register";
import "styles/global.scss";
import HomePage from "./pages/client/HomePage";
import { App, ConfigProvider } from "antd";
import { AppProvider } from "components/context/AppContext";
import ProtectedRoute from "@/components/auth";
import LayoutAdmin from "./components/layout/LayoutAdmin";
import Dashboard from "./pages/admin/Dashboard";
import ManageBook from "./pages/admin/ManageBook";
import ManageOrder from "./pages/admin/ManageOrder";
import ManagerUser from "./pages/admin/ManagerUser";
import enUS from "antd/locale/en_US";
import OrderPage from "./pages/client/OrderPage";
import HistoryPage from "./pages/client/HistoryPage";
// import enVN from "antd/locale/vi_VN";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "/book/:id",
        element: <Book />,
      },
      {
        path: "/order",
        element: <OrderPage />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/history",

        element: (
          <ProtectedRoute>
            <HistoryPage />
          </ProtectedRoute>
        ),
      },
    ],
  },
  {
    path: "/admin",
    element: <LayoutAdmin />,
    children: [
      {
        index: true,
        element: (
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        ),
      },
      {
        path: "book",
        element: (
          <ProtectedRoute>
            <ManageBook />
          </ProtectedRoute>
        ),
      },
      {
        path: "order",
        element: (
          <ProtectedRoute>
            <ManageOrder />
          </ProtectedRoute>
        ),
      },
      {
        path: "user",
        element: (
          <ProtectedRoute>
            <ManagerUser />
          </ProtectedRoute>
        ),
      },
      {
        path: "/admin",
        element: (
          <ProtectedRoute>
            <div>admin page</div>
          </ProtectedRoute>
        ),
      },
    ],
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/register",
    element: <Register />,
  },
]);
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App>
      <AppProvider>
        <ConfigProvider locale={enUS}>
          <RouterProvider router={router} />
        </ConfigProvider>
      </AppProvider>
    </App>
  </StrictMode>
);
