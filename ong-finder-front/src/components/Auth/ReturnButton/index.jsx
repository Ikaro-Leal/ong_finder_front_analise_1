import React from "react";
import styles from "./ReturnButton.module.css"

function ReturnButton( {passadoDoValor2 } ) {

    return(
        <button className={styles.returnButton} onClick={passadoDoValor2}>
            &larr; Voltar para Login
        </button>
    );
}

export default ReturnButton;