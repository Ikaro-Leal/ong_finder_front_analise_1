import React from "react";
import styles from "./AuthToggle.module.css"

function AuthToggle ( { currentView, onViewChange} ) {

    return(
        <div className={styles.toggleContainer}>
            
                <button
                    className={`${styles.toggleButton} ${currentView === 'login' ? styles.activeButton : ''}`}
                    onClick={() => onViewChange('login')}
                >Login
                </button>

                <button
                    className={`${styles.toggleButton} ${currentView === 'registerUser' ? styles.activeButton : ''}`}
                    onClick={() => onViewChange('registerUser')}
                >Cadastro
                </button>
                
        </div>
    );
}

export default AuthToggle;