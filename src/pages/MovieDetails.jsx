import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Star, Clock, Calendar, ArrowLeft, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY || '86f97970d6a89452b451006a88b77626';
const BASE_URL = 'https://api.themoviedb.org/3';

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const response = await axios.get(`${BASE_URL}/movie/${id}?api_key=${API_KEY}&append_to_response=videos,credits`);
        setMovie(response.data);
      } catch (error) {
        console.error('Error fetching movie details:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <Loader2 className="w-12 h-12 animate-spin text-primary" />
      </div>
    );
  }

  if (!movie) return <div>Movie not found.</div>;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8"
    >
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center space-x-2 text-gray-500 hover:text-primary transition-colors mb-6"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Back</span>
      </button>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        <div className="md:col-span-1">
          <img
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            className="w-full rounded-2xl shadow-2xl"
          />
        </div>

        <div className="md:col-span-2 space-y-6">
          <h1 className="text-4xl md:text-5xl font-extrabold">{movie.title}</h1>
          
          <div className="flex flex-wrap items-center gap-6 text-gray-500 dark:text-gray-400">
            <div className="flex items-center space-x-1">
              <Star className="w-5 h-5 text-yellow-500 fill-current" />
              <span className="text-lg font-bold text-dark dark:text-white">{movie.vote_average.toFixed(1)}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="w-5 h-5" />
              <span>{movie.runtime} min</span>
            </div>
            <div className="flex items-center space-x-1">
              <Calendar className="w-5 h-5" />
              <span>{movie.release_date}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {movie.genres.map(genre => (
              <span key={genre.id} className="px-4 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium border border-primary/20">
                {genre.name}
              </span>
            ))}
          </div>

          <div className="space-y-3">
            <h3 className="text-2xl font-bold">Overview</h3>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              {movie.overview}
            </p>
          </div>

          <div className="space-y-3 pt-4">
            <h3 className="text-2xl font-bold">Cast</h3>
            <div className="flex flex-wrap gap-4">
              {movie.credits.cast.slice(0, 5).map(person => (
                <div key={person.id} className="text-center">
                  <div className="w-16 h-16 rounded-full overflow-hidden mb-2 mx-auto">
                    <img 
                      src={person.profile_path ? `https://image.tmdb.org/t/p/w200${person.profile_path}` : 'https://via.placeholder.com/200'} 
                      alt={person.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-xs font-medium w-20 truncate">{person.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default MovieDetails;
