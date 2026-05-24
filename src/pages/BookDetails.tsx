import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import booksData from '../data/books.json';
import { Book } from '../types';

type BookDetailsProps = {
  favorites: number[];
  onToggleFavorite: (id: number) => void;
};

function BookDetails({ favorites, onToggleFavorite }: BookDetailsProps) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [book, setBook] = useState<Book | null>(null);

  useEffect(() => {
    const bookId = Number(id);
    const foundBook = booksData.find(b => b.id === bookId);

    if (foundBook) {
      setBook(foundBook as Book);
    } else {
      navigate('/');
    }
  }, [id, navigate]);

  if (!book) {
    return (
      <main className="container mx-auto p-4">
        <p className="text-center text-gray-500">Загрузка...</p>
      </main>
    );
  }

  const isFavorite = favorites.includes(book.id);

  return (
    <main className="container mx-auto p-4 max-w-2xl">
      <Link to="/" className="text-blue-600 hover:text-blue-800 mb-4 inline-block">
        ← Назад к каталогу
      </Link>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">{book.title}</h1>
        <p className="text-xl text-gray-600 mb-4">{book.author}</p>

        <div className="flex gap-4 mb-4 text-sm text-gray-500">
          <span>📅 Год: {book.year}</span>
          <span>📚 Жанр: {book.genre}</span>
        </div>

        <div className="border-t border-gray-200 pt-4 mb-4">
          <h3 className="font-semibold text-gray-700 mb-2">Описание:</h3>
          <p className="text-gray-600 leading-relaxed">{book.description}</p>
        </div>

        <button
          onClick={() => onToggleFavorite(book.id)}
          className={`mt-4 px-6 py-2 rounded-lg transition-colors ${
            isFavorite
              ? 'bg-rose-100 text-rose-700 hover:bg-rose-200 border border-rose-200'
              : 'bg-blue-100 text-blue-700 hover:bg-blue-200 border border-blue-200'
          }`}
        >
          {isFavorite ? '❤️ В избранном' : '🤍 В избранное'}
        </button>
      </div>
    </main>
  );
}

export default BookDetails;