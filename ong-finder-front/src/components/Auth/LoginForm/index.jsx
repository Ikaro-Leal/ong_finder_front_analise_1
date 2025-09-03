import React from "react";
import styles from "./LoginForm.module.css";

import Input from "../../Ui/Input";
import Button from "../../Ui/Button";


import Facebook from "../../../assets/icons/facebook.svg";
import Google from "../../../assets/icons/google.svg";



function LoginForm() {

    return (
        <form className={styles.formContainer}>

            <h1>Acesse sua conta</h1>
            <p>Faça login para continuar com sua doação ou ter acesso aos demais recursos do site!</p>


            <Input
                label="E-mail"
                id="loginEmail"
                type="email"
                name="emailLogin"
                placeholder="seu@email.com"
                required
            />

            <Input
                label="Senha"
                id="senhaLogin"
                type="passaword"
                name="senhaLogin"
                placeholder="Sua senha"
                required
                className={styles.cpfInput}
            />


            <Button
                children="Entrar"
                type="submit"
                className={styles.enterButton}
            />


            <div className={styles.dividerContainer}>
                <div className={styles.divider}>ou</div>
            </div>


            <div className={styles.socialLoginContainer}>
            
                <Button
                    children={
                        <>
                            <div className={styles.containerLogo}><img src={Facebook} alt="Logo do Facebook" className={styles.icon}/></div>
                            <div className={styles.containerSpan}><span>Continuar com Facebook</span></div>
                        </>
                    }
                />

                 <Button
                    children={
                        <>
                            <div className={styles.containerLogo}><img src={Google} alt="Logo do Google" className={styles.icon}/></div>
                            <div className={styles.containerSpan}><span>Continuar com Google</span></div>
                        </>
                    }
                />

                <a href="#">Esqueci a senha</a>

            </div>

        </form>
    );
}


export default LoginForm;