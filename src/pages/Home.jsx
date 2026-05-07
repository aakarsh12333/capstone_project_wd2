import { useEffect, useRef, useCallback } from 'react';

import { useDispatch, useSelector } from 'react-redux';
import { fetchTrendingMovies } from '../store/slices/movieSlice';
import MovieCard from '../components/ui/MovieCard';
import { Loader2 } from 'lucide-react';

const Home = () => {
  const dispatch = useDispatch();
  const { trending, loading, error, page, totalPages } = useSelector((state) => state.movies);
  const observer = useRef();

  console.log('Home Component State:', { trendingCount: trending.length, loading, error });

  // Reference for the last element in the list
  const lastMovieElementRef = useCallback(
    (node) => {
      if (loading) return;
      if (observer.current) observer.current.disconnect();
      
      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && page < totalPages) {
          dispatch(fetchTrendingMovies(page + 1));
        }
      });
      
      if (node) observer.current.observe(node);
    },
    [loading, page, totalPages, dispatch]
  );

  useEffect(() => {
    // Initial fetch if empty
    dispatch(fetchTrendingMovies(1));
  }, [dispatch]);

  if (error) {
    return (
      <div className="text-center py-20 space-y-4">
        <p className="text-xl text-red-500 font-bold">Error: {error}</p>
        <button 
          onClick={() => dispatch(fetchTrendingMovies(1))}
          className="px-6 py-2 bg-primary text-white rounded-full hover:bg-primary-hover"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <header className="text-center md:text-left">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl mb-4">
          Trending <span className="text-primary">Movies</span>
        </h1>
        <p className="text-gray-500 dark:text-gray-400 max-w-2xl">
          Discover the most popular movies currently trending worldwide. Updated daily with the latest ratings and reviews.
        </p>
      </header>

      <div className="movie-grid">
        {trending.map((movie, index) => {
          if (trending.length === index + 1) {
            return (
              <div ref={lastMovieElementRef} key={`${movie.id}-${index}`}>
                <MovieCard movie={movie} />
              </div>
            );
          } else {
            return <MovieCard key={`${movie.id}-${index}`} movie={movie} />;
          }
        })}
      </div>

      {loading && (
        <div className="flex justify-center py-10">
          <Loader2 className="w-10 h-10 animate-spin text-primary" />
        </div>
      )}

      {!loading && page >= totalPages && trending.length > 0 && (
        <p className="text-center text-gray-500 py-10">You've reached the end of the list.</p>
      )}
    </div>
  );
};

export default Home;
