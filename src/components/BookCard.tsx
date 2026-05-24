import { Book } from '../types';
import { Link } from 'react-router-dom';

type BookCardProps = {
  book: Book;
  isFavorite: boolean;
  onFavoriteToggle: (id: number) => void;
};

function BookCard({ book, isFavorite, onFavoriteToggle }: BookCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow">
      <Link to={`/book/${book.id}`} className="block hover:opacity-80 transition-opacity">
        <h3 className="text-xl font-semibold text-gray-800">{book.title}</h3>
        <p className="text-gray-600 mt-1">Автор: {book.author}</p>
      </Link>
      <p className="text-sm text-gray-500 mt-1">Жанр: {book.genre}</p>
      <p className="text-sm text-gray-400 mt-1">Год: {book.year}</p>

      <button
        onClick={() => onFavoriteToggle(book.id)}
        className={`mt-3 px-4 py-2 rounded-lg transition-colors ${
          isFavorite
            ? 'bg-rose-100 text-rose-700 hover:bg-rose-200 border border-rose-200'
            : 'bg-gray-100 text-blue-700 hover:bg-blue-200 border border-blue-200'
        }`}
      >
        {isFavorite ? '❤️ В избранном' : '🤍 В избранное'}
      </button>
    </div>
  );
}

export default BookCard;