// import Home from './pages/home';
// import './App.css'
// import MovieCard from './components/MovieCard';
// import Fav from './pages/Fav';
// import {Routes,Route } from 'react-router-dom';
// import Navbar from './components/navbar';
// import { MovieProvider } from './contexts/MovieContext';
// import Login from './pages/login.jsx';
// import Register from './pages/register'
// function App() {

//   return (
//     <MovieProvider>
//       <Navbar />
//       <main className="main-content">
//         <Routes>
//           <Route path="/" element={<Home />}/>
//           <Route path="/Fav" element={<Fav />}/>
//           <Route path="/login" element={<Login />} />  
//           <Route path="/register" element={<Register/>}/>
//         </Routes>
//       </main>
//     </MovieProvider>
//   )
// }

// export default App

import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import { MovieProvider } from './contexts/MovieContext';

import Home from './pages/home';
import Fav from './pages/Fav';
import Login from './pages/login.jsx';
import Register from './pages/register';
import Navbar from './components/navbar';

import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsLoggedIn(true);
    } else {
      setIsLoggedIn(false);
    }
  }, []);

  const handleLogin = () => {
    setIsLoggedIn(true);
    navigate('/');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsLoggedIn(false);
    navigate('/login');
  };

  return (
    <MovieProvider>
      <Navbar isLoggedIn={isLoggedIn} onLogout={handleLogout} />
      <main className="main-content">
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          
          {isLoggedIn ? (
            <>
              <Route path="/" element={<Home />} />
              <Route path="/Fav" element={<Fav />} />
            </>
          ) : (
            <Route path="*" element={<Login onLogin={handleLogin} />} />
          )}
        </Routes>
      </main>
    </MovieProvider>
  );
}

export default App;