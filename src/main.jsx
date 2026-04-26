import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Applay from "./Applay/Applya.jsx";
import Home from "./Applay/Home.jsx";
import Features from "./Applay/Features.jsx";
import DashBoard from "./Applay/Dashboard.jsx";
import Price from "./Applay/Price.jsx";
import Login from "./Applay/login.jsx";
import Signup from "./Applay/signup.jsx";
import UploadResume from "./Applay/resumeupload.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

const Root = createBrowserRouter([
  {
    path: "/",
    element: <Applay />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "features",
        element: <Features />,
      },
      {
        path: "dashboard",
        element: <DashBoard />,
      },
      {
        path: "price",
        element: <Price />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "signup",
        element: <Signup />,
      },
      {
        path: "UploadResume",
        element: <UploadResume />,
      },
    ],
  },
]);
createRoot(document.getElementById("root")).render(
  <RouterProvider router={Root} />,
);
