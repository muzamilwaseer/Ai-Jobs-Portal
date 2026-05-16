import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Jobs from './pages/Jobs'
import JobDetail from './pages/JobDetail'
import Profile from './pages/Profile'
import AdminDashboard from './admin/AdminDashboard'
import PostJob from './admin/PostJob'
import RegisterCompany from './admin/RegisterCompany'

const appRouter = createBrowserRouter([
  { path: '/',                           element: <Home /> },
  { path: '/login',                      element: <Login /> },
  { path: '/register',                   element: <Register /> },
  { path: '/jobs',                       element: <Jobs /> },
  { path: '/jobs/:id',                   element: <JobDetail /> },
  { path: '/profile',                    element: <Profile /> },
  { path: '/admin/dashboard',            element: <AdminDashboard /> },
  { path: '/admin/jobs/post',            element: <PostJob /> },
  { path: '/admin/companies/register',   element: <RegisterCompany /> },
])

function App() {
  return (
    <>
      <RouterProvider router={appRouter} />
      <Toaster
        position="top-right"
        toastOptions={{
          style: { background: '#1f2937', color: '#fff', border: '1px solid #374151' }
        }}
      />
    </>
  )
}

export default App