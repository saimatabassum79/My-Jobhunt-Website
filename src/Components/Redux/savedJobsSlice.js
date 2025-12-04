import { createSlice } from "@reduxjs/toolkit";

// Initial state
const initialState = {
  items: [], // saved jobs array
};

// Slice
const savedJobsSlice = createSlice({
  name: "savedJobs",
  initialState,
  reducers: {
    // Toggle job save/unsave
    toggleSave: (state, action) => {
      const job = action.payload;
      const exists = state.items.find((item) => item.id === job.id);

      if (exists) {
        // Remove if already saved
        state.items = state.items.filter((item) => item.id !== job.id);
      } else {
        // Add job to saved list
        state.items.push({
          ...job,
          savedAt: new Date().toISOString(), // extra info: when saved
        });
      }
    },

    // Remove job explicitly
    removeJob: (state, action) => {
      const id = action.payload;
      state.items = state.items.filter((item) => item.id !== id);
    },

    // Clear all saved jobs
    clearAll: (state) => {
      state.items = [];
    },
  },
});

// Export actions
export const { toggleSave, removeJob, clearAll } = savedJobsSlice.actions;

// Export reducer
export default savedJobsSlice.reducer;
