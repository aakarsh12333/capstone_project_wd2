import { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchMovieGenres, fetchTrendingMovies } from '../store/slices/movieSlice';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend 
} from 'recharts';
import { TrendingUp, Film, Star, List } from 'lucide-react';

const COLORS = ['#e50914', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d'];

const Dashboard = () => {
  const dispatch = useDispatch();
  const { trending, genres, loading } = useSelector((state) => state.movies);

  useEffect(() => {
    if (trending.length === 0) dispatch(fetchTrendingMovies(1));
    if (genres.length === 0) dispatch(fetchMovieGenres());
  }, [dispatch, trending.length, genres.length]);

  const genreData = useMemo(() => {
    if (!trending.length || !genres.length) return [];
    
    const counts = {};
    trending.forEach(movie => {
      movie.genre_ids.forEach(id => {
        const genreName = genres.find(g => g.id === id)?.name || 'Other';
        counts[genreName] = (counts[genreName] || 0) + 1;
      });
    });

    return Object.entries(counts)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 8);
  }, [trending, genres]);

  const ratingData = useMemo(() => {
    if (!trending.length) return [];
    return trending.slice(0, 10).map(m => ({
      name: m.title.substring(0, 12) + '...',
      rating: m.vote_average
    }));
  }, [trending]);

  const stats = [
    { label: 'Total Movies', value: trending.length, icon: Film, color: 'text-blue-500' },
    { label: 'Avg Rating', value: (trending.reduce((acc, m) => acc + m.vote_average, 0) / trending.length || 0).toFixed(1), icon: Star, color: 'text-yellow-500' },
    { label: 'Genres', value: genres.length, icon: List, color: 'text-green-500' },
    { label: 'Trending Score', value: 'High', icon: TrendingUp, color: 'text-primary' },
  ];

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-bold mb-2">Movie Analytics Dashboard</h1>
        <p className="text-gray-500 dark:text-gray-400">Real-time insights from trending media data.</p>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white dark:bg-dark-lighter p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 flex items-center space-x-4">
            <div className={`p-3 rounded-xl bg-gray-50 dark:bg-dark ${stat.color}`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
              <p className="text-2xl font-bold">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Genre Distribution */}
        <div className="bg-white dark:bg-dark-lighter p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
          <h3 className="text-xl font-semibold mb-6">Genre Distribution (Trending)</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={genreData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {genreData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Rated Chart */}
        <div className="bg-white dark:bg-dark-lighter p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800">
          <h3 className="text-xl font-semibold mb-6">Ratings Overview (Top 10)</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ratingData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" fontSize={12} tick={{ fill: '#888' }} />
                <YAxis fontSize={12} tick={{ fill: '#888' }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1f1f1f', border: 'none', borderRadius: '8px', color: '#fff' }}
                />
                <Bar dataKey="rating" fill="#e50914" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
