import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import SignupPage from './pages/Signup.jsx'
import LoginPage from './pages/Login.jsx'
import Ride from './pages/Ride.jsx'
import Home from './pages/Home.jsx'
const App = () => {
  const router =  createBrowserRouter([
    {
      path: '/signup',
      element: <SignupPage/>
    },
    {
      path:'/login',
      element:<LoginPage/>
    },{
      path:'/',
      element:<Home/>
    },
    {
      path:'/ride',
      element:<Ride/>
    }
  ])
  return (
    <>
      <RouterProvider router={router}/>
    </>
  )
}

export default App