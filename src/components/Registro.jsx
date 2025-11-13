import React, { useState } from 'react';
import RegistroBienvenida from './RegistroBienvenida';
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import api from "../data/api.js";
import { toast } from "react-toastify";
import { joiResolver } from "@hookform/resolvers/joi";
import registerSchema from "../validators/registro.validator.js";
import { useDispatch } from "react-redux";
import { loguear } from "../features/user.slice";

const Registro = () => {
  const { register, handleSubmit, watch, formState: { errors } } = useForm({
    resolver: joiResolver(registerSchema)
  });

  const [fotoPerfil, setFotoPerfil] = useState(""); 
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const password = watch("password");
  const confirmPassword = watch("confirmPassword");
  const isDisabled = !password || !confirmPassword || password !== confirmPassword;

  // --- Subir imagen a Cloudinary ---
  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setLoading(true);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "prueba"); 
    formData.append("cloud_name", "dwxircl4f"); 

    try {
      const res = await fetch(`https://api.cloudinary.com/v1_1/dwxircl4f/image/upload`, {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      setFotoPerfil(data.secure_url);
      toast.success("Imagen subida correctamente");
    } catch (err) {
      console.error("Error al subir imagen:", err);
      toast.error("Error al subir imagen");
    } finally {
      setLoading(false);
    }
  };

  // --- Registrar usuario ---
  const onSubmit = (data) => {
    api.post("/v1/auth/register", {
      username: data.username,
      email: data.email,
      password: data.password,
      confirmPassword: data.confirmPassword,
      fotoPerfil: fotoPerfil || undefined,
    }).then(response => {
      if (response.data.token) {
        localStorage.setItem("token", response.data.token);
        dispatch(loguear());
        navigate("/dashboard");
      } else {
        console.log(response.data.message);
      }
    }).catch(error => {
      if (error.response) {
        toast.error(error.response.data.message);
      } else {
        console.error("Error de conexión:", error.message);
      }
    });
  };

  return (
    <div className="page">
      <aside className="login-wrapper">
        <div className="login-card">
          <h2 className="brand">Crear cuenta</h2>

          <form className="login-form" autoComplete="off" onSubmit={handleSubmit(onSubmit)}>
            <label htmlFor="nombre">Nombre completo</label>
            <input id="nombre" type="text" placeholder="Tu nombre" {...register("username", { required: true })} />
            {errors.username && <span className="error">{errors.username.message}</span>}

            <label htmlFor="email">Correo electrónico</label>
            <input id="email" type="email" placeholder="tu@correo.com" {...register("email", { required: true })} />
            {errors.email && <span className="error">{errors.email.message}</span>}

            <label htmlFor="pass">Contraseña</label>
            <input id="pass" type="password" placeholder="••••••••" {...register("password", { required: true })} />
            {errors.password && <span className="error">{errors.password.message}</span>}

            <label htmlFor="pass2">Repetir contraseña</label>
            <input id="pass2" type="password" placeholder="••••••••" {...register("confirmPassword", { required: true })} />
            {errors.confirmPassword && <span className="error">{errors.confirmPassword.message}</span>}

          
            <label htmlFor="fotoPerfil">Foto de perfil</label>
            <input id="fotoPerfil" type="file" accept="image/*" onChange={handleUpload} />
            {loading && <p>Subiendo imagen...</p>}
            {fotoPerfil && (
              <img
                src={fotoPerfil.replace("/upload/", "/upload/c_scale,w_100/f_auto/q_auto/")}
                alt="Preview"
                style={{ marginTop: "10px", borderRadius: "50%", width: "100px", height: "100px" }}
              />
            )}

            <button type="submit" className="btn" disabled={isDisabled || loading}>
              Registrar
            </button>
          </form>

          <p className="small">
            ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
          </p>
        </div>
      </aside>
      <RegistroBienvenida />
    </div>
  );
};

export default Registro;