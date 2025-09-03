import React from "react";
import styles from "./Button.module.css";

// Explicações
// children = O conteúdo do botão (texto, ícones, etc.).
// className = Classe CSS opcional, passada pelo pai, para estilização individual, onde estilização é feita no pai
    // como declara no elemento pai a className Extra: dentro de </> --> digitar "className={styles.NOME}"
// ... rest = destinado a receber outros tributos (TYPE, onClick, aria ...)



function Button({ children, className = '', ...rest }) {

    const finalClassName = `${styles.Button} ${className}`;

    return <button className={finalClassName} {...rest}>
        {children}
    </button>;
}


export default Button;