import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import CoolPage from './pages/yunus.js';
import HomePage from './pages/HomePage.tsx'
import AboutPage from './pages/AboutPage.tsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "yun",
    element: <CoolPage />,
  },
  {
    path: 'home',
    element: <HomePage />,
  },
   {
    path: 'about',
    element: <AboutPage />,
  },

  


]);



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
