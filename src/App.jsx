import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import CollectionPage from './pages/CollectionPage'
import Home from './pages/Home'
import { ToastContainer, toast } from 'react-toastify';
const App = () => {



  return (
    <div className='min-h-screen w-full bg-gray-950 text-white'>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/collection' element={<CollectionPage/>} />
      </Routes>
      <ToastContainer tost/>
      
    </div>
  )
}

export default App