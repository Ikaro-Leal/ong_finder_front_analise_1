// Em: src/components/auth/RegisterUserForm/index.jsx

import React from 'react'; // Apenas o React é necessário

import styles from './RegisterUserForm.module.css';

import Input from '../../Ui/Input';
import Button from '../../Ui/Button';
import Select from '../../Ui/Select';
import PasswordInput from '../../Ui/PasswordInput';

import { formatCPF, formatPhone, formatDate  } from '../../../utils/formatters';


// function RegisterUserForm({ formData, errors, handleChange, handleSubmit, handleBlur, isLoading  }) {
const RegisterUserForm = React.forwardRef(({ formData, errors, handleChange, handleSubmit, handleBlur, isLoading}, ref) => {

  // <<< NOVA FUNÇÃO INTERMEDIÁRIA
  // Esta função aplica as máscaras e depois chama a função principal da AuthPage
  const handleLocalChange = (event) => {
    let { name, value } = event.target;

    // Aplica as máscaras de formatação
    if (name === 'cpf') {
      value = formatCPF(value);
    }
    if (name === 'phone') {
      value = formatPhone(value);
    }
    if (name === 'birthdate') {
       value = formatDate(value); 
    } 

    // Cria um "evento sintético" com o valor formatado para enviar ao General
    const syntheticEvent = {
      ...event,
      target: {
        ...event.target,
        name,
        value,
      },
    };

    // Chama a função handleChange da AuthPage com o evento modificado
    handleChange(syntheticEvent);
  };

  const onFormSubmit = (event) => {
    event.preventDefault();
    handleSubmit();
  };

  const genderOptions = [
    { value: '', label: 'Selecione...' },
    { value: 'masculino', label: 'Masculino' },
    { value: 'feminino', label: 'Feminino' },
    { value: 'outro', label: 'Outro' },
    { value: 'nao-informar', label: 'Prefiro não informar' },
  ];

  return (
    <form className={styles.formContainer} onSubmit={onFormSubmit} noValidate>
      <h1>Crie sua Conta de Voluntário</h1>
      <p>Preencha seus dados para começar a fazer a diferença.</p>

      <div className={styles.formGrid}>
        <div className={styles.formField}>
          <Input
            label="Nome Completo"
            id="user-name"
            name="userName"
            placeholder="seu nome"
            value={formData.userName}
            onChange={handleLocalChange} // <<< USA A FUNÇÃO LOCAL
            onBlur={handleBlur}          // <<< onBlur RESTAURADO
          />
          <div className={styles.errorContainer}>
          {errors.userName && <p className={styles.error}>{errors.userName}</p>}
          </div>
        </div>

        <div className={styles.formField}>
          <Input
            label="CPF"
            id="reg-cpf"
            name="cpf"
            value={formData.cpf}
            placeholder="seu CPF"
            onChange={handleLocalChange} // <<< USA A FUNÇÃO LOCAL
            onBlur={handleBlur}          // <<< onBlur RESTAURADO
          />
          <div className={styles.errorContainer}>
          {errors.cpf && <p className={styles.error}>{errors.cpf}</p>}
          </div>
        </div>

        <div className={styles.formField}>
          <Input
            label="Data de nascimento"
            id="reg-birthdate"
            name="birthdate"
            type="text"
            placeholder="dd/mm/aaaa"
            value={formData.birthdate}
            onChange={handleLocalChange} // <<< USA A FUNÇÃO LOCAL
            onBlur={handleBlur}          // <<< onBlur RESTAURADO
          />
          <div className={styles.errorContainer}>
          {errors.birthdate && <p className={styles.error}>{errors.birthdate}</p>}
          </div>
        </div>

        <div className={styles.formField}>
          <Select
            label="Gênero"
            id="reg-gender"
            name="gender"
            options={genderOptions}
            value={formData.gender}
            onChange={handleLocalChange} // <<< USA A FUNÇÃO LOCAL
            onBlur={handleBlur}          // <<< onBlur RESTAURADO
          />
          <div className={styles.errorContainer}>
          {errors.gender && <p className={styles.error}>{errors.gender}</p>}
          </div>
        </div>

        <div className={styles.formField}>
          <Input
            label="Telefone"
            id="reg-phone"
            name="phone"
            type="tel"
            placeholder="seu telefone"
            value={formData.phone}
            onChange={handleLocalChange} // <<< USA A FUNÇÃO LOCAL
            onBlur={handleBlur}          // <<< onBlur RESTAURADO
          />
          <div className={styles.errorContainer}>
          {errors.phone && <p className={styles.error}>{errors.phone}</p>}
          </div>
        </div>

        <div className={styles.formField}>
          <Input
            label="E-mail"
            id="user-email"
            name="email"
            type="email"
            placeholder="seu@email.com"
            value={formData.email}
            onChange={handleLocalChange} // <<< USA A FUNÇÃO LOCAL
            onBlur={handleBlur}          // <<< onBlur RESTAURADO
          />
          <div className={styles.errorContainer}>
          {errors.email && <p className={styles.error}>{errors.email}</p>}
          </div>
        </div>

        <div className={styles.formField}>
          <PasswordInput
            label="Senha"
            id="user-password"
            name="password"
            type="password"
            placeholder="seu senha"
            value={formData.password}
            onChange={handleLocalChange} // <<< USA A FUNÇÃO LOCAL
            onBlur={handleBlur}          // <<< onBlur RESTAURADO
          />
          <div className={styles.errorContainer}>
          {errors.password && <p className={styles.error}>{errors.password}</p>}
          </div>
        </div>
        
        <div className={styles.formField}>
          <PasswordInput
            label="Confirme a Senha"
            id="user-password2"
            name="password2"
            type="password"
            placeholder="confirme sua senha"
            value={formData.password2}
            onChange={handleLocalChange} // <<< USA A FUNÇÃO LOCAL
            onBlur={handleBlur}          // <<< onBlur RESTAURADO
          />
          <div className={styles.errorContainer}>
          {errors.password2 && <p className={styles.error}>{errors.password2}</p>}
          </div>
        </div>

      </div>

      <Button type="submit"  isLoading={isLoading} loadingType="submit" >Cadastrar</Button>
    </form>
  );
});

export default RegisterUserForm;