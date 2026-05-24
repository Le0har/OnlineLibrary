import { Book } from '../types';

type GenreFilterProps = {
  books: Book[];
  selectedGenre: string;
  onGenreChange: (genre: string) => void;
};

function GenreFilter({ books, selectedGenre, onGenreChange }: GenreFilterProps) {
  const genres = ['Все жанры', ...new Set(books.map(book => book.genre))];

  return (
    <div className="mb-6">
      <select
        value={selectedGenre}
        onChange={(e) => onGenreChange(e.target.value)}
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
      >
        {genres.map(genre => (
          <option key={genre} value={genre}>
            {genre}
          </option>
        ))}
      </select>
    </div>
  );
}

export default GenreFilter;