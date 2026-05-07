import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Search, Moon, Sun, LayoutDashboard, Film } from 'lucide-react';
import { toggleDarkMode } from '../../store/slices/uiSlice';
import { setSearchQuery } from '../../store/slices/movieSlice';

const Navbar = () => {
  const [localSearch, setLocalSearch] = useState('');
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { darkMode } = useSelector((state) => state.ui);

  const handleSearch = (e) => {
    e.preventDefault();
    if (localSearch.trim()) {
      dispatch(setSearchQuery(localSearch));
      navigate('/search');
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white dark:bg-dark-lighter shadow-md transition-colors duration-300">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <Film className="w-8 h-8 text-primary" />
          <span className="text-2xl font-bold tracking-tighter text-primary">CINEFLIX</span>
        </Link>

        <form onSubmit={handleSearch} className="hidden md:flex items-center relative w-1/3">
          <input
            type="text"
            placeholder="Search movies..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="w-full pl-10 pr-12 py-2 rounded-full border border-gray-300 dark:border-gray-700 bg-gray-100 dark:bg-dark focus:outline-none focus:ring-2 focus:ring-primary transition-all"
          />
          <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-500" />
          <button 
            type="submit"
            className="absolute right-2 top-1.5 px-3 py-1 bg-primary text-white text-xs font-bold rounded-full hover:bg-primary-hover transition-colors"
          >
            Go
          </button>
        </form>

        <div className="flex items-center space-x-6">
          <Link to="/dashboard" className="flex items-center space-x-1 hover:text-primary transition-colors">
            <LayoutDashboard className="w-5 h-5" />
            <span className="hidden sm:inline">Dashboard</span>
          </Link>
          
          <button
            onClick={() => dispatch(toggleDarkMode())}
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors"
          >
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
