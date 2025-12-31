import { combineReducers } from '@reduxjs/toolkit';

// Import your slices here
// import exampleSlice from './exampleSlice';

const rootReducer = combineReducers({
  // Add your slices here
  // example: exampleSlice,
});

export type RootState = ReturnType<typeof rootReducer>;

export default rootReducer;