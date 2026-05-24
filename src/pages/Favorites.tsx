import { useState, useEffect } from 'react';
import booksData from '../data/books.json';
import BookCard from '../components/BookCard';
import { Book } from '../types';

type FavoritesProps = {
  favorites: number[];
  onToggleFavorite: (id: number) => void;
};

function Favorites({ favorites, onToggleFavorite }: FavoritesProps) {
  const [books, setBooks] = useState<Book[]>([]);

  useEffect(() => {
    setBooks(booksData as Book[]);
  }, []);

  const favoriteBooks = books.filter(book => favorites.includes(book.id));

  return (
    <main className="container mx-auto p-4">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        📖 Мои избранные книги ({favoriteBooks.length})
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {favoriteBooks.map(book => (
          <BookCard
            key={book.id}
            book={book}
            isFavorite={true}
            onFavoriteToggle={onToggleFavorite}
          />
        ))}
      </div>

      {favoriteBooks.length === 0 && (
        <p className="text-center text-gray-500 mt-8">
          😔 У вас пока нет избранных книг. Добавьте их на главной странице!
        </p>
      )}
    </main>
  );
}

export default Favorites;