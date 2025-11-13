import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import { desloguear } from "../../features/user.slice";


const Header = () => {

    const navigate = useNavigate();
    const dispatch = useDispatch();
    const foto = useSelector((state) => state.user.foto);

    const Logout = () => {

        localStorage.removeItem("token");
        navigate("/login");
        dispatch(desloguear());

    };
    return (
        <header className="header">
            <div className="header_brand">Dispatch</div>
            <img
                src={foto}
                alt="Foto de perfil"
                className="header_user_foto"
            />
            <button className="header_logout" onClick={Logout}>
                Cerrar sesión
            </button>
        </header>
    );
};

export default Header;