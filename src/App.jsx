import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { initDarkMode } from './store/slices/uiSlice';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import Search from './pages/Search';
import Dashboard from './pages/Dashboard';
import MovieDetails from './pages/MovieDetails';

function App() {
  const dispatch = useDispatch();
  const { darkMode } = useSelector((state) => state.ui);

  useEffect(() => {
    dispatch(initDarkMode());
  }, [dispatch]);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'dark bg-dark text-white' : 'bg-gray-50 text-dark'}`}>
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/movie/:id" element={<MovieDetails />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
