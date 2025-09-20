/**
 * ID: AUTH-006
 * File: src/components/auth/ReturnButton/index.jsx
 * Tipo: Componente Auxiliar (Chapter Master - Jago Sevatarion)
 * Propósito: Botão simples para retornar à view de login na AuthPage.
 * Observação: Componente stateless; apenas dispara o callback `onReturnClick`.
 */

import React from 'react';

import styles from './ReturnButton.module.css';

/**
 * ID: AUTH-006-COMP
 * ReturnButton — botão para retornar à tela de login.
 *
 * @param {{ onReturnClick: () => void }} props - onReturnClick: callback acionado ao clicar.
 * @returns {JSX.Element}
 */
function ReturnButton({ onReturnClick, isSubmitting  }) {
  return (
    <button
      type="button"
      className={styles.returnButton}
      onClick={onReturnClick}
      disabled={isSubmitting}
    >
      &larr; Voltar para Login
    </button>
  );
}

export default ReturnButton;
