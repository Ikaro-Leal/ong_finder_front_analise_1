/**
 * ID: AUTH-010
 * File: src/components/Ui/Select/index.jsx
 * Tipo: Componente de UI (Cadia)
 * Propósito: Select reutilizável com label e suporte a estado de erro visual.
 * Observação: A prop `error` é extraída e usada apenas para controle de estilo.
 */

import React from 'react';
import styles from './Select.module.css';

import { ChevronDown } from 'react-feather';


/**
 * ID: AUTH-010-COMP
 * Select — componente de select com label e tratamento de erro visual.
 *
 * @param {Object} props
 * @param {string} props.label - Texto do label associado ao select.
 * @param {string} props.id - Id do select (associação com o label).
 * @param {Array<{value: string, label: string}>} [props.options] - Opções renderizadas dentro do select.
 * @param {string} [props.className] - Classe CSS adicional aplicada ao wrapper.
 * @param {boolean} [props.error] - Quando true, aplica estilo de erro (não é passado para o DOM).
 * @param {...Object} rest - Props nativas do select (value, onChange, disabled, aria-*, etc.) repassadas para o elemento `<select>`.
 *
 * @returns {JSX.Element}
 */
function Select({ label, id, options = [], className = '', error, ...rest }) {
  const wrapperClassName = `${styles.selectWrapper} ${className}`;
  const selectClassName = `${styles.select} ${error ? styles.error : ''}`;

  

  return (
    <div className={wrapperClassName}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>

      {/*
        Nota:
        - Extraímos `error` das props para evitar passá-lo ao elemento <select> (previne warnings).modivi
        - `...rest` deve conter apenas props válidas para <select> (ex.: value, onChange, disabled, aria-*).
        */}
      <select id={id} className={selectClassName} {...rest}>
        {options.map((option) => (
          <option key={option.value || option.label} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

        <span className={styles.chevWrapper}>
          <ChevronDown size={20} />
        </span>
    </div>
  );
}

export default Select;
