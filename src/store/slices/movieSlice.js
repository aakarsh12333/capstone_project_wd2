import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_KEY = import.meta.env.VITE_TMDB_API_KEY || '8d641390fd909890a59937402967657d';
const BASE_URL = 'https://api.themoviedb.org/3';


export const fetchTrendingMovies = createAsyncThunk(
  'movies/fetchTrending',
  async (page = 1, { rejectWithValue }) => {
    try {
      console.log('Fetching trending movies with key:', API_KEY ? 'EXISTS' : 'MISSING');
      const response = await axios.get(`${BASE_URL}/trending/movie/day?api_key=${API_KEY}&page=${page}`);
      return response.data;
    } catch (error) {
      console.error('TMDB API Error:', error.response?.data || error.message);
      return rejectWithValue(error.response?.data?.status_message || 'Failed to fetch trending movies');
    }
  }
);

export const searchMovies = createAsyncThunk(
  'movies/searchMovies',
  async ({ query, page = 1 }, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}&page=${page}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.status_message || 'Search failed');
    }
  }
);

export const fetchMovieGenres = createAsyncThunk(
  'movies/fetchGenres',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${BASE_URL}/genre/movie/list?api_key=${API_KEY}`);
      return response.data.genres;
    } catch (error) {
      return rejectWithValue(error.response?.data?.status_message || 'Failed to fetch genres');
    }
  }
);

const initialState = {
  trending: [],
  searchResults: [],
  genres: [],
  loading: false,
  error: null,
  page: 1,
  totalPages: 0,
  searchQuery: '',
};

const movieSlice = createSlice({
  name: 'movies',
  initialState,
  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    clearSearchResults: (state) => {
      state.searchResults = [];
      state.page = 1;
    },
  },
  extraReducers: (builder) => {
    builder
      // Trending
      .addCase(fetchTrendingMovies.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTrendingMovies.fulfilled, (state, action) => {
        state.loading = false;
        if (action.meta.arg === 1) {
          state.trending = action.payload.results;
        } else {
          state.trending = [...state.trending, ...action.payload.results];
        }
        state.totalPages = action.payload.total_pages;
        state.page = action.payload.page;
      })
      .addCase(fetchTrendingMovies.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      })
      // Search
      .addCase(searchMovies.fulfilled, (state, action) => {
        state.loading = false;
        if (action.meta.arg.page === 1) {
          state.searchResults = action.payload.results;
        } else {
          state.searchResults = [...state.searchResults, ...action.payload.results];
        }
        state.totalPages = action.payload.total_pages;
        state.page = action.payload.page;
      })
      // Genres
      .addCase(fetchMovieGenres.fulfilled, (state, action) => {
        state.genres = action.payload;
      });
  },
});

export const { setSearchQuery, clearSearchResults } = movieSlice.actions;
export default movieSlice.reducer;
