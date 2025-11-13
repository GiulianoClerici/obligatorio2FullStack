import { configureStore } from "@reduxjs/toolkit";
import userReducer from "../features/user.slice";
import reviewReducer from "../features/review.slice"

export const store = configureStore({
  reducer: {
    user: userReducer,
    reviews: reviewReducer

  },
});

export default store;