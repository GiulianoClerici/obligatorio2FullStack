import React from 'react'
import LoginBienvenida from './LoginBienvenida'
import { Link, useNavigate } from "react-router";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import api from "../data/api.js"
import { loguear } from "../features/user.slice";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";


const Login = () => {

    const { t, i18n } = useTranslation();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { register, handleSubmit, watch, formState: { errors } } = useForm();

    const username = watch("username");
    const password = watch("password");

    const isDisabled = !username || !password;

    const onSubmit = data => {
        console.log(data);
        api.post("/v1/auth/login", {
            username: data.username,
            password: data.password
        }).then(response => {
            if (response.data.token) {
                localStorage.setItem("token", response.data.token);
                dispatch(loguear());
                navigate("/dashboard");
            } else { console.log(response.data.message); }

        }).catch(error => {
            if (error.response) {
                toast.error(error.response.data.message);
            } else {
                console.error("Error de conexión:", error.message);
            }
        });
    }


    const cambiarIdioma = e => {
        i18n.changeLanguage(e.target.value);
    }


    return (
        <div className="page">
            <aside className="login-wrapper" aria-label="Panel de inicio de sesión">
                <div className="login-card">
                    <select onChange={cambiarIdioma}>
                        <option value="es">Español</option>
                        <option value="en">English</option>
                    </select>
                    <h2 className="brand">Dispatch</h2>
                    <form className="login-form" autoComplete="on" onSubmit={handleSubmit(onSubmit)}>

                        <label htmlFor="username">Nombre de usuario</label>
                        <input id="username" name="username" type="text" placeholder="Nombre de Usuario"  {...register("username", { required: true })} />
                        {errors.username && <span className="error">Este campo es obligatorio</span>}

                        <label htmlFor="pass">Contraseña</label>
                        <input id="pass" name="password" type="password" placeholder="••••••••" {...register("password", { required: true })} />
                        {errors.password && <span className="error">Este campo es obligatorio</span>}

                        <button type="submit" className="btn" disabled={isDisabled}> Entrar </button>
                    </form>
                    <p className="small">
                        ¿No tienes cuenta? <Link to="/registro">Registrate</Link>
                    </p>
                </div>
            </aside>
            <LoginBienvenida></LoginBienvenida>
        </div>

    )
}

export default Login