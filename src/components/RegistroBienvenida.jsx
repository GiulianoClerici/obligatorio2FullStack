import React from 'react'
import { useTranslation } from "react-i18next";

const RegistroBienvenida = () => {
    const { t, i18n } = useTranslation();
    return (
        <main className="welcome">
            <div className="welcome-overlay">
                <div className="welcome-text">
                    <h1>{t("join")}</h1>
                    <p>{t("subJoin")}</p>
                </div>
            </div>
        </main>

    )
}

export default RegistroBienvenida
