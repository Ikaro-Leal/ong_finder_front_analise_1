import React from "react";
import styles from "./Button.module.css";

// Explicações
// children - O conteúdo do botão (texto, ícones, etc.).



function Button( { children, className = '', ...rest }) {

    return(
        <button
            className={styles.Button}
            {...rest}
        >
            {children}
        </button>
    );
}

export default Button;