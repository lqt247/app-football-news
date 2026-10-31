import { createSlice } from "@reduxjs/toolkit";

const newsSlice = createSlice({
  name: "news",
  initialState: {
    clickCount: 0, 
  },
  reducers: {
    incrementClick: (state) => {
      state.clickCount += 1;
    }
  }
});

export const { incrementClick } = newsSlice.actions;
export default newsSlice.reducer;
