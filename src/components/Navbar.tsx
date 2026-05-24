import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <header className="bg-white shadow-md p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-3xl font-bold text-gray-800">
          📚 Онлайн-библиотека
        </Link>

        <nav className="flex gap-4">
          <Link
            to="/"
            className="text-gray-600 hover:text-blue-600 transition-colors"
          >
            📚 Каталог
          </Link>
          <Link
            to="/favorites"
            className="text-gray-600 hover:text-blue-600 transition-colors"
          >
            ❤️ Избранное
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;