import React from "react";
import styles from "./ReturnButton.module.css"

function ReturnButton( {onReturnClick } ) {

    return(
        <button className={styles.returnButton} onClick={onReturnClick}>
            &larr; Voltar para Login
        </button>
    );
}

export default ReturnButton;