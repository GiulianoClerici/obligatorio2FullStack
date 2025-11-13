import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  logged: false,
  premium: false,
  contador: 0,
  reviews: [],
  foto: "https://res.cloudinary.com/dwxircl4f/image/upload/v1763061857/efjww0ehgcmogmdg1ni9.webp"
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    loguear: (state) => {
      state.logged = true;
    },
    desloguear: (state) => {
      state.logged = false;
      state.premium = false;
      state.contador = 0;
    },
    setPremium: (state, action) => {
      state.premium = action.payload;
    },
    setContador: (state, action) => {
      state.contador = action.payload;
    }, 
    setReviews: (state, action) => {
      state.reviews = action.payload;
    },
    agregarReview: (state, action) => {
      state.reviews.push(action.payload);
    },
    setFoto: (state, action) => {
      state.foto = action.payload;
    }
  },
});

export const { loguear, desloguear, setPremium, setContador, setReviews,agregarReview, setFoto } = userSlice.actions;

export default userSlice.reducer;
