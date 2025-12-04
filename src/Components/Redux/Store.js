import { configureStore } from "@reduxjs/toolkit";
import savedJobsReducer from "./savedJobsSlice";
 // যদি cart থাকে
// দরকার হলে আরও slice add করতে পারো

export const store = configureStore({
  reducer: {
    savedJobs: savedJobsReducer,
   
  },
});
