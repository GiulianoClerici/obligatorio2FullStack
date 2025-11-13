
import { createSlice } from "@reduxjs/toolkit";
import api from "../data/api.js";

const initialState = {
  tipos: [],
  articulos: {}, 
  filtrados: []
};

const reviewSlice = createSlice({
  name: "reviews",
  initialState,
  reducers: {
    setTipos: (state, action) => {
      state.tipos = action.payload;
    },
    setArticulos: (state, action) => {
      state.articulos = action.payload; 
    },
    filtrarPorTipo: (state, action) => {
      const tipo = action.payload;
      state.filtrados = tipo ? state.articulos[tipo] : [];
    }
  }
});

export const { setTipos, setArticulos, filtrarPorTipo } = reviewSlice.actions;

export default reviewSlice.reducer;

export const cargarDatosIniciales = () => async (dispatch) => {
  try {
    const tiposRes = await api.get("/v1/review/tipos");
    dispatch(setTipos(tiposRes.data));

    const articulosRes = await api.get("/v1/review/articulos");
    dispatch(setArticulos(articulosRes.data));
  } catch (err) {
    console.error("Error cargando datos:", err);
  }
};