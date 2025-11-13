import React from 'react'
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { cargarDatosIniciales } from "../features/review.slice.js";
import Formulario from "./dashboard/Formulario"
import HeaderDashboard from "./dashboard/HeaderDashboard.jsx"
import Datos from './dashboard/Datos.jsx';
import { setPremium, setContador, setReviews, setFoto } from "../features/user.slice.js";
import api from "../data/api";
import Contenido from './dashboard/Contenido.jsx';

const Dashboard = () => {

    const dispatch = useDispatch();

    useEffect(() => {
        api.get("/v1/review/misReviews")
            .then((response) => {
                if (response.status === 200) {
                    const reviewsFiltradas = response.data.map(r => ({
                        contenido: r.contenido,
                        puntuacion: r.puntuacion,
                        username: r.usuario.username,
                        articulo: r.articulo,
                        tipoArticulo: r.tipoArticulo,
                        _id:r._id,
                        fechaCreacion: r.fechaCreacion
                    }));
                    dispatch(setReviews(reviewsFiltradas));
                }
            })
            .catch(error => {
                console.error("Error al cargar las reviews", error);
            });

        api.get("/v1/usuario/me")
            .then((response) => {
                if (response.status === 200) {
                    const { premium, contador, fotoPerfil } = response.data;
                    dispatch(setPremium(premium));
                    dispatch(setContador(contador));
                    dispatch(setFoto(fotoPerfil))
                }
            })
            .catch((error) => {
                console.error("Error al obtener el estado", error);
            });




        dispatch(cargarDatosIniciales());
    }, [dispatch]);

    return (
        <>
            <HeaderDashboard />
            <div className="page-dashboard">
                <Formulario />
                <Contenido/>
                <Datos />
            </div>
        </>
    )
}

export default Dashboard