import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "../pages/Home";
import HoverLab from "../pages/HoverLab";
import NavbarLab from "../pages/NavbarLab";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/hoverlab",
    element: <HoverLab />,
  },
  {
    path: "/navbarlab",
    element: <NavbarLab />,
  },
]);

const AppRouteContent = () => {
  return <RouterProvider router={router} />;
};

const AppRoute = () => {
  return <AppRouteContent />;
};

export default AppRoute;
