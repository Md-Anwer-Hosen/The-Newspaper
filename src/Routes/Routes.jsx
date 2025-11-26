import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import HomepageLayout from "../layouts/HomepageLayout";
import CategoriesNews from "../pages/CategoriesNews";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../components/AuthLayouts/Login";
import Register from "../components/AuthLayouts/Register";
import NewsDetails from "../pages/NewsDetails";
import PrivetRoute from "../contexts/PrivetRoute";
import Loading from "../components/Loading";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomepageLayout />,
    children: [
      {
        index: true,
        element: <Navigate to="/categories/0" replace />,
      },
      {
        path: "categories/:id",
        element: <CategoriesNews />,
        loader: () => fetch("/news.json"),
        hydrateFallbackElement: <Loading />,
      },
    ],
  },
  {
    path: "auth",
    element: <AuthLayout />,
    children: [
      {
        path: "login",
        element: <Login />,
        index: true,
      },
      {
        path: "register",
        element: <Register />,
      },
    ],
  },

  {
    path: "news-details/:id",
    element: (
      <PrivetRoute>
        <NewsDetails />
      </PrivetRoute>
    ),
    loader: () => fetch("/news.json"),
    hydrateFallbackElement: <Loading />,
  },
  {
    path: "*",
    element: <h1>404 ! Page not found</h1>,
  },
]);

export default router;
