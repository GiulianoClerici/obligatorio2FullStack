import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { filtrarPorTipo } from "../../features/review.slice.js";
import api from "../../data/api.js"
import { toast } from "react-toastify";
import { setContador, agregarReview } from "../../features/user.slice.js";


const Formulario = () => {
    const { register, handleSubmit, watch } = useForm();
    const dispatch = useDispatch();

    const tipos = useSelector((state) => state.reviews.tipos);
    const articulos = useSelector((state) => state.reviews.filtrados);
    const contadorActual = useSelector((state) => state.user.contador);


    const tipoSeleccionado = watch("tipo");

    useEffect(() => {
        dispatch(filtrarPorTipo(tipoSeleccionado));
    }, [tipoSeleccionado, dispatch]);

    const onSubmit = (data) => {
        console.log(data);
        api.post("/v1/review/crearReview", {
            contenido: data.contenido,
            articulo: data.articulo,
            puntuacion: data.puntuacion
        }).then(response => {
            if (response.status == 201) {
                const nuevaReview = response.data.review.review;
                toast.success("¡Review creada con éxito!");
                dispatch(setContador(contadorActual + 1));               
                dispatch(agregarReview({
                    _id: nuevaReview._id,
                    contenido: nuevaReview.contenido,
                    articulo: nuevaReview.articulo,
                    puntuacion: nuevaReview.puntuacion,
                    tipoArticulo: nuevaReview.tipoArticulo,
                    username: nuevaReview.username,
                    fechaCreacion: nuevaReview.fechaCreacion
                }));
            } else {
                toast.error(response.data.message || "No se pudo crear la review.");
            }
        }).catch(error => {
            if (error.response) {
                console.log(error)
                toast.error(error.response.data.error);
            } else {
                console.error("Error de conexión:", error.message);
                toast.error("Error de conexión con el servidor.");
            }
        });
    };

    return (
        <aside className="sidebar-left">
            <div className="review-card">
                <h2 className="brand">Agregar Review</h2>
                <form className="review-form" onSubmit={handleSubmit(onSubmit)}>

                  
                    <label htmlFor="tipo">Tipo de artículo</label>
                    <select id="tipo" {...register("tipo", { required: true })}>
                        <option value="">Selecciona</option>
                        {tipos.map((tipo, index) => (
                            <option key={index} value={tipo}>
                                {tipo}
                            </option>
                        ))}
                    </select>

                  
                    <label htmlFor="articulo">Artículo</label>
                    <select
                        id="articulo"
                        {...register("articulo", { required: true })}
                        disabled={!tipoSeleccionado}
                    >
                        <option value="">
                            {tipoSeleccionado ? "Selecciona" : "Elige un tipo primero"}
                        </option>
                        {articulos.map((art) => (
                            <option key={art._id} value={art._id}>
                                {art.titulo}
                            </option>
                        ))}
                    </select>

                    <label htmlFor="puntuacion">Puntuación</label>
                    <select id="puntuacion" {...register("puntuacion", { required: true })}>
                        <option value="">Selecciona</option>
                        {Array.from({ length: 10 }, (_, i) => (
                            <option key={i + 1} value={i + 1}>
                                {i + 1}
                            </option>
                        ))}
                    </select>

                    <label htmlFor="contenido">Contenido</label>
                    <input
                        id="contenido"
                        type="text"
                        placeholder="Escribe tu review aquí..."
                        {...register("contenido", { required: true })}
                    />

                    <button type="submit" className="btn">
                        Agregar
                    </button>
                </form>
            </div>
        </aside>
    );
};

export default Formulario;