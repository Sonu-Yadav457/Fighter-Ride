import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import SignupPage from './pages/Signup.jsx'
import LoginPage from './pages/Login.jsx'
import Ride from './pages/Ride.jsx'
import Home from './pages/Home.jsx'
import Contact from './pages/Contact.jsx'
import AboutUs from './pages/AboutUs.jsx'
import AppChat from './components/OndemandChatbot.jsx'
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
    },
    {
      path:'/contact',
      element:<Contact/>
    },{
      path:'/aboutus',
      element:<AboutUs/>
    }
  ])
  return (
    <>
      <RouterProvider router={router}/>
      {/* Chatbot rendered fixed at bottom right on all pages */}
      <div style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 1000 }}>
        <AppChat />
      </div>
    </>
  )
}

export default App