import { createSlice } from "@reduxjs/toolkit";

const jobSlice = createSlice({
  name: "job",
  initialState: {
    allJobs: [],
    searchQuery: "",
  },
  reducers: {
    setAllJobs: (state, action) => { state.allJobs = action.payload },
    setSearchQuery: (state, action) => { state.searchQuery = action.payload },
  }
});

export const { setAllJobs, setSearchQuery } = jobSlice.actions;
export default jobSlice.reducer;