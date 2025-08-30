import React from "react";
import { useState } from "react";

// import Input from "../../components/Ui/Input";
// import Button from "../../components/Ui/Button";

import AuthToggle from "../../components/Auth/AuthToggle";
import LoginForm from "../../components/Auth/LoginForm";
import RegisterOngForm from "../../components/Auth/RegisterOngForm";
import RegisterUserForm from "../../components/Auth/RegisterUserForm";
import ReturnButton from "../../components/Auth/ReturnButton";

import styles from './AuthPage.module.css';

function AuthPage(){    

    const [valor1, valor2] = useState('view3')

    return(
        <div className={styles.authPageContainer}>
            <h1>Tenebrius</h1>

            <br />
            <br />
{/* 
                <AuthToggle
                    passado1={valor1}
                    passado2={valor2}
                />

                {valor1 === 'view1' && <h1>111111111</h1>}
                {valor1 === 'view2' && <h1>222222222</h1>}
                {valor1 === 'view3' && <h1>333333333</h1>} */}

            <br />
            <br />
                    
                    {/* <LoginForm/> */}

            <br />
            <br />

                {/* <RegisterOngForm/> */}
                {/* <RegisterUserForm/> */}
                <ReturnButton/>

            <br />
            <br />

        </div>
    );
}

export default AuthPage;