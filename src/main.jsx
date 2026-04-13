import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router'
import Root from './layout/Root'
import HomePage from './pages/homePage/HomePage'
import ErrorPage from './pages/errorPage/ErrorPage'
import Apps from './pages/apps/Apps'
import InstallApps from './pages/installApps/InstallApps'
import { router } from './router/Routes'
import InstallAppsProvider from './context/InstallAppsProvider'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <InstallAppsProvider>
      <RouterProvider router={router}/>
    </InstallAppsProvider>
  </StrictMode>,
)
