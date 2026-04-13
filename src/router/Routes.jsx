import { createBrowserRouter } from "react-router";
import Root from "../layout/Root";
import HomePage from "../pages/homePage/HomePage";
import Apps from "../pages/apps/Apps";
import InstallApps from "../pages/installApps/InstallApps";
import ErrorPage from "../pages/errorPage/ErrorPage";
import AppDetails from "../pages/AppDetails/AppDetails";
import Dashboard from "../pages/Dashboard/Dashboard";

export const router = createBrowserRouter([
  {
    path : '/',
    Component : Root,
    children : [
      {index : true, Component : HomePage},
      {
        path : '/apps',
        Component : Apps
      },
      {
        path : '/apps/:id',
        Component : AppDetails
      },
      {
        path : '/installation',
        Component : InstallApps
      },
      {
        path : '/dashboard',
        Component : Dashboard
      },
    ],
    errorElement : <ErrorPage/>
  }
])