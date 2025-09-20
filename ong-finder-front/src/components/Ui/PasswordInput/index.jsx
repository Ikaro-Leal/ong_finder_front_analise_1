import React, { useState } from 'react';
import styles from './PasswordInput.module.css';
import { Eye, EyeOff } from 'react-feather'; // Importa os ícones que assimilamos

import Input from '../Input'; // Reutilizamos nosso átomo Input


// Este componente encapsula a lógica de mostrar/ocultar
function PasswordInput(props) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const toggleVisibility = () => {
    setIsPasswordVisible((prev) => !prev);
  };

  return (
    <div className={styles.passwordInputWrapper}>
      <Input
        // Passa todas as props recebidas (label, name, value, etc.) para o Input filho
        {...props}
        // A mágica acontece aqui: o tipo muda com base no estado
        type={isPasswordVisible ? 'text' : 'password'}
      />
      <button
        type="button"
        onClick={toggleVisibility}
        className={styles.toggleButton}
        aria-label={isPasswordVisible ? 'Ocultar senha' : 'Mostrar senha'}
      >
        {isPasswordVisible ? <EyeOff size={17} /> : <Eye size={17} />}
      </button>
    </div>
  );
}

export default PasswordInput;