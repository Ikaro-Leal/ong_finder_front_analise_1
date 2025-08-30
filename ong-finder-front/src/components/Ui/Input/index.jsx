import React from "react";
import styles from "./Input.module.css";

// =============== Explicações ===============
// type = por padrão tem o tipo "text"<div className=""></div>
// className = posso ser passado mais de um className, por padrão é "input"
// {...rest} = serve para atribuir diversos atributos para o input



function Input( { label, id, type = 'text', className = '', ...rest} ) {

    return(
        <div className={styles.wrapperClassName}>
            
            <label htmlFor={id} className={styles.label}>{label}</label>

            <input
                id={id} 
                type={type}
                className={styles.input}
                {...rest} 
            />

        </div>
    );
}

export default Input;