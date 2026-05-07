import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { searchMovies, setSearchQuery } from '../store/slices/movieSlice';
import MovieCard from '../components/ui/MovieCard';
import { Search as SearchIcon, SlidersHorizontal, Loader2 } from 'lucide-react';
import useDebounce from '../hooks/useDebounce';

const Search = () => {
  const dispatch = useDispatch();
  const { searchResults, loading, searchQuery } = useSelector((state) => state.movies);
  const [sortBy, setSortBy] = useState('popularity.desc');
  const [localQuery, setLocalQuery] = useState(searchQuery);
  const debouncedQuery = useDebounce(localQuery, 500);

  useEffect(() => {
    if (debouncedQuery) {
      dispatch(searchMovies({ query: debouncedQuery, page: 1 }));
      dispatch(setSearchQuery(debouncedQuery));
    }
  }, [debouncedQuery, dispatch]);

  const sortedResults = [...searchResults].sort((a, b) => {
    if (sortBy === 'vote_average.desc') return b.vote_average - a.vote_average;
    if (sortBy === 'release_date.desc') return new Date(b.release_date) - new Date(a.release_date);
    return b.popularity - a.popularity;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-xl">
          <input
            type="text"
            placeholder="Search for movies..."
            value={localQuery}
            onChange={(e) => setLocalQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-dark-lighter focus:ring-2 focus:ring-primary outline-none transition-all"
          />
          <SearchIcon className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
        </div>

        <div className="flex items-center space-x-3">
          <SlidersHorizontal className="w-5 h-5 text-gray-400" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-white dark:bg-dark-lighter border border-gray-300 dark:border-gray-700 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="popularity.desc">Most Popular</option>
            <option value="vote_average.desc">Top Rated</option>
            <option value="release_date.desc">Latest Release</option>
          </select>
        </div>
      </div>

      {loading && searchResults.length === 0 ? (
        <div className="flex justify-center py-20">
          <Loader2 className="w-12 h-12 animate-spin text-primary" />
        </div>
      ) : (
        <>
          {sortedResults.length > 0 ? (
            <div className="movie-grid">
              {sortedResults.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          ) : (
            debouncedQuery && !loading && (
              <div className="text-center py-20">
                <p className="text-xl text-gray-500">No movies found for "{debouncedQuery}"</p>
              </div>
            )
          )}
        </>
      )}
    </div>
  );
};

export default Search;
