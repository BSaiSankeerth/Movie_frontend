import Home from './pages/home';
import './App.css'
import MovieCard from './components/MovieCard';
import Fav from './pages/Fav';
import {Routes,Route } from 'react-router-dom';
import Navbar from './components/navbar';
import { MovieProvider } from './contexts/MovieContext';
function App() {

  return (
    <MovieProvider>
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />}/>
          <Route path="/Fav" element={<Fav />}/>
        </Routes>
      </main>
    </MovieProvider>
  )
}

export default App
