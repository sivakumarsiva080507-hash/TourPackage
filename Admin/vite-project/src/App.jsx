import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import Sidebar from './Components/Sidebar/Sidebar'
import { BrowserRouter,Route,Routes } from 'react-router-dom'
import Booking from './Pages/Booking'
import Users from './Pages/Users'
import Addpackage from './Pages/Addpackage'
import Allpackages from './Pages/Allpackages'
import Dashboard from './Pages/Dashboard'
import UpdatePackage from './Pages/UpdatePackage'
import './App.css'

const App = () => {
  return (
    <div className='app'>
      <Sidebar/>
      <div className="main">
        <Navbar/>
        <Routes>
          <Route path='/bookings' element={<Booking/>}/>
          <Route path='/users' element={<Users/>}/>
          <Route path='/add' element={<Addpackage/>}/>
          <Route path='/list' element={<Allpackages/>}/>
          <Route path='/' element={<Dashboard/>}/>
          <Route path='/update/:id' element={<UpdatePackage/>}/>
        </Routes>
      </div>
    </div>
  )
}

export default App