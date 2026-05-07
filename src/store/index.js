import { configureStore } from '@reduxjs/toolkit';
import movieReducer from './slices/movieSlice';
import uiReducer from './slices/uiSlice';

const store = configureStore({
  reducer: {
    movies: movieReducer,
    ui: uiReducer,
  },
});

export default store;
