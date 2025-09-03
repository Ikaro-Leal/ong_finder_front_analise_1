import React from "react";
import styles from "./Input.module.css";

// =============== Explicações ===============
// label = texto do <label>, que aparece acima do input.
// id =  id do input e usado no htmlFor do <label>.
// type = O tipo do input (padrão: 'text').
// className = Classe CSS opcional, passada pelo pai, para estilização individual, onde estilização é feita no pai
    // como declara no elemento pai a className Extra: dentro de </> --> digitar "className={styles.NOME}"
// {...rest} = serve para atribuir diversos atributos para o input



function Input({ label, id, type = "text", className = '', ...rest }) {

    const wrapperClassName = `${styles.inputWrapper} ${className}`;

 return (
    
    <div className={wrapperClassName}>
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