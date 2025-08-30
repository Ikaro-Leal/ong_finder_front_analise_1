import React from "react";
import styles from "./LoginForm.module.css";

import Input from "../../Ui/Input";
import Button from "../../Ui/Button";


import Facebook from "../../../assets/icons/facebook.svg";
import Google from "../../../assets/icons/google.svg";



function LoginForm() {

    let iconFacebook = <Facebook/>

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
            />


            <Button
                children="Entrar"
                type="submit"
            />


            <div className={styles.divider}>ou</div>


            <div className={styles.socialLoginContainer}>
            
                <Button
                    children={
                        <>
                            <img src={Facebook} alt="Logo do Facebook" className={styles.icon}/>
                            <span>Continuar com Facebook</span>
                        </>
                    }
                />

                 <Button
                    children={
                        <>
                            <img src={Google} alt="Logo do Google" className={styles.icon}/>
                            <span>Continuar com Google</span>
                        </>
                    }
                />

                <a href="#">Esqueci a senha</a>

            </div>

        </form>
    );
}


export default LoginForm;