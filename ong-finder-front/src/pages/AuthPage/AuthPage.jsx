import React from "react";
import { useState } from "react";

// import Button from "../../components/Ui/Button";
// import Input from "../../components/Ui/Input";

import AuthToggle from "../../components/Auth/AuthToggle";
import LoginForm from "../../components/Auth/LoginForm";
import RegisterOngForm from "../../components/Auth/RegisterOngForm";
import RegisterUserForm from "../../components/Auth/RegisterUserForm";
import ReturnButton from "../../components/Auth/ReturnButton";

import styles from './AuthPage.module.css';

function AuthPage(){    

    const [activeView, setActiveView] = useState('login');
    // const [activeView, setActiveView] = useState('registerUser');
    // const [activeView, setActiveView] = useState('registerOng');

    return(
        <div className={styles.authPageContainer}>
            <h1>Tenebrius</h1>

            {/* <LoginForm/> */}
            <br />
            <br />

            <div className={styles.authWrapper}>

            {activeView === 'registerOng' ? (
                <ReturnButton onReturnClick={()=> setActiveView('login')}/>
            ) : (
                <AuthToggle
                    currentView={activeView}
                    onViewChange={setActiveView}
                />
            )}


            {/* complemento do useState: possivel renderização condicional dos outros formulários */}
            {activeView === 'login' && <LoginForm/>}
            {activeView === 'registerUser' && <RegisterUserForm/>}
            {activeView === 'registerOng' && <RegisterOngForm/>}


            <div className={styles.footerLinks}>
                {/* <a href="#">Esqueci a senha</a> */}

                {activeView !== 'registerOng' && (
                    <button
                        className={styles.linkButton}
                        onClick={()=> setActiveView('registerOng')}
                    >Cadastrar Ong
                    </button>
                )}
            </div>

            </div>
                <h1>Sai da div</h1>
        </div>
    );
}

export default AuthPage;