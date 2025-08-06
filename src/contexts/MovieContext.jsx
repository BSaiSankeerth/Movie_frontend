import React, { createContext, useState, useEffect } from "react";

const MovieContext = createContext();

export const useMovieContext = () => React.useContext(MovieContext);

export const MovieProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  // New function to fetch favorites from the backend
  const fetchFavorites = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      setLoading(false);
      setFavorites([]);
      return;
    }
    try {
      const response = await fetch('http://localhost:5000/api/favorites', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (!response.ok) {
        throw new Error('Failed to fetch favorites');
      }
      const data = await response.json();
      setFavorites(data);
    } catch (error) {
      console.error('Error fetching favorites:', error);
    } finally {
      setLoading(false);
    }
  };

  // useEffect now just calls the fetchFavorites function on mount
  useEffect(() => {
    fetchFavorites();
  }, []);
const addToFavorites = async (movie) => {
  const token = localStorage.getItem('token');
  if (!token) {
    alert("Please log in to add favorites.");
    return;
  }
  try {
    const response = await fetch(`http://localhost:5000/api/favorites`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(movie)
    });
    if (response.ok) {
      await fetchFavorites();
    }
  } catch (error) {
    console.error("Error adding to favorites:", error);
  }
};

  const removeFromFavorites = async (movieId) => {
    const token = localStorage.getItem('token');
    if (!token) return;
    try {
      const response = await fetch(`http://localhost:5000/api/favorites/${movieId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        await fetchFavorites();
      }
    } catch (error) {
      console.error("Error removing from favorites:", error);
    }
  };

  const isFavorite = (movieId) => {
    return favorites.some(movie => movie._id === movieId);
  };

  const value = {
    favorites,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
    loading
  };

  return (
    <MovieContext.Provider value={value}>
      {children}
    </MovieContext.Provider>
  );
};

export default MovieContext;