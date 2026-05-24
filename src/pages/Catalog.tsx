import { useState, useEffect } from 'react';
import booksData from '../data/books.json';
import BookCard from '../components/BookCard';
import SearchBar from '../components/SearchBar';
import GenreFilter from '../components/GenreFilter';
import { Book } from '../types';

type CatalogProps = {
  favorites: number[];
  onToggleFavorite: (id: number) => void;
};

function Catalog({ favorites, onToggleFavorite }: CatalogProps) {
  const [books, setBooks] = useState<Book[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedGenre, setSelectedGenre] = useState<string>('Все жанры');

  useEffect(() => {
    setBooks(booksData as Book[]);
  }, []);

  const filteredBooks = books.filter(book => {
    if (selectedGenre !== 'Все жанры' && book.genre !== selectedGenre) {
      return false;
    }

    const searchLower = searchTerm.toLowerCase();
    return (
      book.title.toLowerCase().includes(searchLower) ||
      book.author.toLowerCase().includes(searchLower)
    );
  });

  return (
    <main className="container mx-auto p-4">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        </div>
        <div className="sm:w-64">
          <GenreFilter
            books={books}
            selectedGenre={selectedGenre}
            onGenreChange={setSelectedGenre}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 min-h-[400px]">
        {filteredBooks.map(book => (
          <BookCard
            key={book.id}
            book={book}
            isFavorite={favorites.includes(book.id)}
            onFavoriteToggle={onToggleFavorite}
          />
        ))}
      </div>

      {filteredBooks.length === 0 && (
        <p className="text-center text-gray-500 mt-8">Ничего не найдено 😔</p>
      )}
    </main>
  );
}

export default Catalog;