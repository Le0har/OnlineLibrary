import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Catalog from './pages/Catalog';
import Favorites from './pages/Favorites';
import BookDetails from './pages/BookDetails';

function App() {
  const [favorites, setFavorites] = useState<number[]>([]);

  useEffect(() => {
    const savedFavorites = localStorage.getItem('favorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  const toggleFavorite = (bookId: number) => {
    let newFavorites: number[];

    if (favorites.includes(bookId)) {
      newFavorites = favorites.filter(id => id !== bookId);
    } else {
      newFavorites = [...favorites, bookId];
    }

    setFavorites(newFavorites);
    localStorage.setItem('favorites', JSON.stringify(newFavorites));
  };

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <Routes>
          <Route
            path="/"
            element={<Catalog favorites={favorites} onToggleFavorite={toggleFavorite} />}
          />
          <Route
            path="/favorites"
            element={<Favorites favorites={favorites} onToggleFavorite={toggleFavorite} />}
          />
          <Route
            path="/book/:id"
            element={<BookDetails favorites={favorites} onToggleFavorite={toggleFavorite} />}
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;