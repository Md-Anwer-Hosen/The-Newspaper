import { createBrowserRouter, RouterProvider } from "react-router-dom";
import HomepageLayout from "../layouts/HomepageLayout";
import CategoriesNews from "../pages/CategoriesNews";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomepageLayout />,
    children: [
      {
        path: "categories/:id",
        element: <CategoriesNews />,
        loader: () => fetch("/news.json"),
      },
    ],
  },
]);

export default router;
