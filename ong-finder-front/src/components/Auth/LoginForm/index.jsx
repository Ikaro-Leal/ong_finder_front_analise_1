/**
 * ID: AUTH-002
 * File: src/components/auth/LoginForm/index.jsx
 * Tipo: Componente de Formulário (Primarcas - Lion)
 * Propósito: Formulário de login. Valida campos localmente e prepara dados para envio.
 *
 * Observações:
 * - Não realiza chamadas de API aqui — apenas validações e sinalização de sucesso (console/alert).
 * - Mensagens de erro possuem id (ex.: 'loginEmail-error') para compatibilidade com aria-describedby do Input.
 * - Recomendações:
 *    - Substituir alert por um componente de feedback/notification do design system.
 *    - Evitar que botões não relacionados submetam o form (os botões sociais aqui são type="button").
 *    - Adicionar PropTypes ou migrar para TypeScript para maior segurança de tipos.
 */

import React, { useState } from 'react';
// import React from 'react';


import styles from './LoginForm.module.css';

import Input from '../../Ui/Input';
import Button from '../../Ui/Button';
import PasswordInput from '../../Ui/PasswordInput';

import Facebook from '../../../assets/icons/facebook.svg';
import Google from '../../../assets/icons/google.svg';




const LoginForm = React.forwardRef(({ formData, errors, handleChange, handleSubmit, handleBlur, isLoading }, ref) => {
  // A 'ref' agora é recebida como segundo argumento

  const onFormSubmit = (event) => {
    event.preventDefault(); // O componente ainda previne o comportamento padrão do form.
    handleSubmit(); // Mas agora ele apenas chama a função do General (AuthPage).
  };


  return (
    <form ref={ref} className={styles.formContainer} onSubmit={onFormSubmit} noValidate>
      <h1>Acesse sua conta</h1>
      <p>
        Faça login para continuar com sua doação ou ter acesso aos demais recursos do site!
      </p>

<div className={styles.inputsContainer}>
<div className={styles.formField}>
        <Input
          label="E-mail"
          type="email"
          id="login-email"
          name="email"
          placeholder="seu@email.com"
          value={formData.email}
          onChange={handleChange}
          onBlur={handleBlur} // <<< REATIVE O 'onBlur' AQUI
        />
        <div className={styles.errorContainer}>
          {errors.email && <p className={styles.error}>{errors.email}</p>}
        </div>
      </div>

      <div className={styles.formField}>
        <PasswordInput
          label="Senha"
          type="password"
          id="login-password"
          name="password"
          placeholder="sua senha"
          value={formData.password}
          onChange={handleChange}
          onBlur={handleBlur} // <<< E AQUI
        />
        <div className={styles.errorContainer}>
          {errors.password && <p className={styles.error}>{errors.password}</p>}
        </div>
      </div>
      </div>

      <Button type="submit" isLoading={isLoading} className={styles.enterButton} loadingType="spinner" >Entrar</Button>


      <div className={styles.dividerContainer}>
        <div className={styles.divider}>ou</div>
      </div>

      <div className={styles.socialLoginContainer}>
        {/* ID: AUTH-002-COMP-SOCIAL
            Bloco de botões de login social (Facebook / Google).
            Observação: Definidos como type="button" para evitar submissão acidental do form.
            Implementar o fluxo OAuth/handler real ao integrar com backend/serviço de auth.
        */}
        <Button
          type="button"
          children={
            <>
              <div className={styles.containerLogo}>
                <img src={Facebook} alt="Logo do Facebook" className={styles.icon} />
              </div>
              <div className={styles.containerSpan}>
                <span>Continuar com Facebook</span>
              </div>
            </>
          }
        />

        <Button
          type="button"
          children={
            <>
              <div className={styles.containerLogo}>
                <img src={Google} alt="Logo do Google" className={styles.icon} />
              </div>
              <div className={styles.containerSpan}>
                <span>Continuar com Google</span>
              </div>
            </>
          }
        />

        {/* ID: AUTH-002-COMP-FP
            Link "Esqueci a senha" — atualmente um placeholder; implementar rota/funcionalidade se necessário.
        */}
        <a href="#">Esqueci a senha</a>
      </div>
    </form>
  );
});

export default LoginForm;
