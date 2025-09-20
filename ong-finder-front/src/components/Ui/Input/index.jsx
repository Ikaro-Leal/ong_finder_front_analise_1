/**
 * ID: AUTH-009
 * File: src/components/Ui/Input/index.jsx
 * Tipo: Componente de UI (Cadia)
 * Propósito: Input genérico com label, suporte a estado de erro visual e aprimoramentos de acessibilidade.
 *
 * Observações gerais:
 * - O prop `error` é extraído das props para controle de estilo e atributos ARIA; **não** é repassado ao elemento <input>.
 * - Quando `error` for truthy:
 *    - Aplicamos classe de erro para alteração visual (styles.error).
 *    - Adicionamos `aria-invalid="true"` ao <input> para leitores de tela.
 *    - Adicionamos `aria-describedby` apontando para `${id}-error`, que **deve** existir no DOM (ex.: um <span id={`${id}-error`}>Message</span>).
 * - Evite passar props inválidas diretamente ao <input> (por isso usamos `...rest` **após** extrair `error`).
 * - Exemplo de uso acessível (fora deste componente):
 *      <Input id="email" label="Email" value={...} onChange={...} error={hasError} />
 *      {hasError && <span id="email-error" role="alert">Email inválido</span>}
 */

import React from 'react';
import styles from './Input.module.css';

/**
 * ID: AUTH-009-COMP
 * Input — componente de campo com label e estado de erro.
 *
 * @param {Object} props
 * @param {string} props.label - Texto do label mostrado acima do input.
 * @param {string} props.id - Id do input (associação com o label).
 * @param {string} [props.className] - Classe CSS adicional para o wrapper.
 * @param {boolean|any} [props.error] - Valor de erro. Quando truthy:
 *                                        - aplica estilo visual de erro,
 *                                        - define aria-invalid,
 *                                        - define aria-describedby apontando para `${id}-error`.
 *                                        Observação: este prop é usado apenas para controle de UI/ARIA e não é repassado ao DOM automaticamente.
 * @param {...Object} rest - Props adicionais (type, value, onChange, placeholder, aria-*, etc.) repassadas ao <input>.
 *
 * @returns {JSX.Element}
 */
function Input({ label, id, className = '', error, ...rest }) {
  // Monta classes mantendo compatibilidade com strings adicionais passadas via className.
  const wrapperClassName = `${styles.inputWrapper} ${className}`.trim();
  const inputClassName = `${styles.input} ${error ? styles.error : ''}`.trim();

  return (
    <div className={wrapperClassName}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>

      {/*
        Notas de implementação:
        - Extraímos `error` das props para evitar passá-lo ao elemento <input>.
        - `...rest` deve conter apenas atributos válidos para o input (ex.: type, value, onChange, placeholder, aria-*).
        - `aria-invalid={!!error}` força booleano (true/false).
        - `aria-describedby` é definido apenas quando há erro, para evitar apontar para um id inexistente.
      */}
      <input
        id={id}
        className={inputClassName}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        {...rest}
      />
    </div>
  );
}

export default Input;
