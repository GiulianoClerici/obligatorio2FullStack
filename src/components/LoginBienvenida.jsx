import React from 'react'
import { useTranslation } from "react-i18next";

const LoginBienvenida = () => {
    const { t, i18n } = useTranslation();
  return (
     <main className="welcome">
                <div className="welcome-overlay">
                    <div className="welcome-text">
                        <h1>{t("welcome")}</h1>
                        <p>{t("subWelcome")}</p>
                    </div>
                </div>
            </main>
  )
}

export default LoginBienvenida