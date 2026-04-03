import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import AllBlogsScreen from './pages/AllBlogs'
import MyBlogsScreen from './pages/MyBlogs'
import ProfileScreen from './pages/ProfileScreen'
import LoginScreen from './pages/Login'
import RegisterScreen from './pages/Register'
import { ToastContainer } from 'react-toastify'


const App = () => {
  return (
    <Router>
      <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/login' element={<LoginScreen />} />
          <Route path='/register' element={<RegisterScreen />} />
          <Route path='/blogs' element={<AllBlogsScreen />} />
          <Route path='/profile' element={<ProfileScreen />} />
          <Route path='/profile/blogs' element={<MyBlogsScreen />} />
        </Routes>
        <Footer />
        <ToastContainer />
      </div>
    </Router>
  )
}

export default App
