/**
 * ID: AUTH-005
 * File: src/components/auth/AuthToggle/index.jsx
 * Tipo: Componente Auxiliar (Chapter Master - Luis Dante - Nihilus)
 * Propósito: Controla a alternância entre views de autenticação (ex.: login / cadastro de usuário).
 * Observação: Componente stateless; recebe `currentView` e `onViewChange` como props.
 */

import React from 'react';

import styles from './AuthToggle.module.css';

import { LogIn, User } from 'react-feather';

/**
 * ID: AUTH-005-COMP
 * AuthToggle — botões que alternam a view ativa na AuthPage.
 *
 * @param {{ currentView: string, onViewChange: (view: string) => void }} props
 * @returns {JSX.Element}
 */
function AuthToggle({ currentView, onViewChange, isSubmitting  }) {
  return (
    <div className={styles.toggleContainer}>
      <button
        className={`${styles.toggleButton} ${currentView === 'login' ? styles.activeButton : ''}`}
        onClick={() => onViewChange('login')}
        type="button"
        disabled={isSubmitting}
      >
        <div className={styles.childrenWrapperLogin}>
          <span className={styles.loginIcon}><LogIn size={17}/></span> <span className={styles.loginText}>Login</span>
        </div>

      </button>

      <button
        className={`${styles.toggleButton} ${currentView === 'registerUser' ? styles.activeButton : ''}`}
        onClick={() => onViewChange('registerUser')}
        type="button"
        disabled={isSubmitting}
      >
        <div className={styles.childrenWrapperUser}>
          <span className={styles.userIcon}><User size={17}/></span> <span className={styles.userText}>Cadastro</span> 
        </div>

      </button>

      {/* ID: AUTH-005-COMP-ALT
          Botão alternativo para abrir o fluxo de cadastro de ONG (comentado).
          - Use este bloco para UX alternativa se desejar incluir 'Cadastrar ONG' diretamente no toggle.
          - Mantido como comentário para fácil reativação.
      */}
{/*       
      <button
        className={`${styles.toggleButton} ${currentView === 'registerOng' ? styles.activeButton : ''}`}
        onClick={() => onViewChange('registerOng')}
        type="button"
        disabled={isSubmitting}
      >
        Cadastro ONG
      </button>
      */}
    </div>
  );
}

export default AuthToggle;
