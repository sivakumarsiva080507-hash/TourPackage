import React, { useState } from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import './components/Navheroexp/Navheroexp'
import Navheroexp from './components/Navheroexp/Navheroexp'
import Login from './components/Login/Login'
import Footer from './components/Footer/Footer'
import Packages from './components/Packages/Packages'
import Packagedetails from './components/Pages/Packagedetails/Packagedetails';
import Home from './components/Home';
import BookNow from './components/BookNow/BookNow';
import Bookings from './components/Pages/Bookings/Bookings';
import Logout from './components/Login/Logout';
import ScrollToTop from './components/ScrollToTop';
import Success from './components/Pages/Success';
const App = () => {

  const [showLogin, setShowLogin] = useState(false);
  const[logout,setLogout]=useState(false)

  return (
    <>
      {showLogin ? <Login setShowLogin={setShowLogin} /> : null}
      {logout?<Logout setLogout={setLogout}/> :null}
      <div className="main-app">
        <Navheroexp setShowLogin={setShowLogin} setLogout={setLogout} />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/package/:id' element={<Packagedetails />} />
          <Route path='/package/booking/:id' element={<BookNow setShowLogin={setShowLogin}/>} />
          <Route path='/mybookings' element={<Bookings/>}/>
          <Route path='/success' element={<Success />}/>
        </Routes>
        <Footer />
      </div>



    </>
  );
};



export default App