// Em: src/pages/AuthPage/AuthPage.jsx

import React, { useState, useEffect, useRef } from 'react'; 

import { SwitchTransition, CSSTransition } from 'react-transition-group';


import styles from './AuthPage.module.css';

import { useFormValidation } from '../../hooks/useFormValidation';


import AuthToggle from '../../components/Auth/AuthToggle';
import LoginForm from '../../components/Auth/LoginForm';
import RegisterUserForm from '../../components/Auth/RegisterUserForm';
import RegisterOngForm from '../../components/Auth/RegisterOngForm';
import ReturnButton from '../../components/Auth/ReturnButton';

import Button from '../../components/Ui/Button';


function AuthPage() {
  const [activeView, setActiveView] = useState('login');
  const [submissionStatus, setSubmissionStatus] = useState('idle');
   const isSubmitting = submissionStatus === 'loading';



  const [allFormsData, setAllFormsData] = useState({
    login: { email: '', password: '' },
    registerUser: {
      userName: '', cpf: '', birthdate: '', gender: '', phone: '',
      email: '', password: '', password2: ''
    },
    registerOng: {
      ongName: '', cnpj: '', category: '', website: '', logo: null,
      phone: '', email: '', password: '', password2: '',
      cep: '', state: '', city: '', district: '', street: '', number: '', complement: ''
    }
  });

  // O hook é chamado aqui, com a ordem de declaração correta.
  const { errors, setErrors, validateForm, validateField } = useFormValidation(allFormsData[activeView]);

  useEffect(() => {
    window.scrollTo(0, 0);
    setErrors({});
  }, [activeView]);

  const handleFormChange = (formType, event) => {
    const { name, value, type, files } = event.target;

    // Limpa o erro do campo ao começar a interagir
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }

    // <<< NOVA LÓGICA DE VALIDAÇÃO INSTANTÂNEA PARA ARQUIVOS
    if (type === 'file') {
      const file = files ? files[0] : null;
      // Valida o arquivo imediatamente
      const error = validateField(name, file);
      // Se houver um erro, atualiza o estado de erros
      if (error) {
        setErrors((prev) => ({ ...prev, [name]: error }));
      }
    }
    // FIM DA NOVA LÓGICA

    // Atualiza o estado principal com os novos dados
    setAllFormsData((prevData) => ({
      ...prevData,
      [formType]: {
        ...prevData[formType],
        [name]: type === 'file' ? (files ? files[0] : null) : value
      }
    }));
  };
  
  // O handleBlur agora usa o validateField que vem do hook.
  const handleBlur = (event) => {
    const { name, value } = event.target;
    const error = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleOngNextStep = () => {
    const fieldsToValidate = ['ongName', 'cnpj', 'category', 'phone', 'email', 'password', 'password2', 'logo'];
    const isStep1Valid = validateForm(fieldsToValidate);
    return isStep1Valid;
  };

  const handleSubmit = (formType) => {
    let fieldsToValidate = [];
    
    if (formType === 'login') {
      fieldsToValidate = ['email', 'password'];
    } else if (formType === 'registerUser') {
      fieldsToValidate = ['userName', 'cpf', 'birthdate', 'gender', 'phone', 'email', 'password', 'password2'];
    } else if (formType === 'registerOng') {
      fieldsToValidate = ['ongName', 'cnpj', 'category', 'phone', 'email', 'password', 'password2', 'cep', 'state', 'city', 'district', 'street', 'number'];
    }


    // Nova isFormValid - com o loading
const isFormValid = validateForm(fieldsToValidate);

    if (isFormValid) {
      setSubmissionStatus('loading');

      // <<< LÓGICA DE TEMPO ADAPTATIVO AQUI >>>
      // Define a duração da animação com base no tipo de formulário.    2000 6500
      const submissionTime = formType === 'login' ? 1250 : 2300;

      setTimeout(() => {
        const currentFormData = allFormsData[formType];
        console.log(`Dados validados:`, currentFormData);
        setSubmissionStatus('success');
      }, submissionTime); // <<< USA A VARIÁVEL DE TEMPO AQUI

    } else {
      console.log('Formulário contém erros.');
    }

    const resetForm = () => {
    setSubmissionStatus('idle');
    setActiveView('login');
  };



  };

    

  const resetForm = () => {
    // Função para voltar ao estado inicial após o sucesso
    setSubmissionStatus('idle');
    setActiveView('login');
  };
  

    // <<< O RITO DOS ELOS DE ALMA (Refs) >>>

  const loginRef = useRef(null);
  const registerUserRef = useRef(null);
  const registerOngRef = useRef(null);


  const nodeRefs = {
    login: loginRef,
    registerUser: registerUserRef,
    registerOng: registerOngRef,
  };


  const currentNodeRef = nodeRefs[activeView];

  






  return (
    <div className={styles.authPageContainer}>
      <main className={styles.authWrapper}>
        
        {submissionStatus === 'success' ? (
          <div className={styles.successContainer}>
            <h2>Cadastro enviado com sucesso!</h2>
            <p>Sua solicitação foi registrada.</p>
            <Button onClick={resetForm}>Voltar ao Início</Button>
          </div>
        ) : (
          <>
            {activeView === 'registerOng' ? (
              <ReturnButton onReturnClick={() => setActiveView('login')}
              isSubmitting={isSubmitting} 
            />
              
            ) : (
              <AuthToggle 
                currentView={activeView}
                onViewChange={setActiveView}
                isSubmitting={isSubmitting} 
              />
            )}

            <SwitchTransition mode="out-in">
              <CSSTransition
                key={activeView} //<<< PASSE O ELO DE ALMA AQUI
              nodeRef={currentNodeRef} // O elo que o CSSTransition usa

                timeout={300}              // <<<<<< timer master da animação de UseState das telas
                classNames={{
                  enter: styles.fadeEnter,
                  enterActive: styles.fadeEnterActive,
                  exit: styles.fadeExit,
                  exitActive: styles.fadeExitActive,
                }}
              >

                <>   

            {activeView === 'login' && (
              <LoginForm
              ref={loginRef}
                formData={allFormsData.login}
                errors={errors}
                handleChange={(e) => handleFormChange('login', e)}
                handleSubmit={() => handleSubmit('login')}
                handleBlur={handleBlur}
                isLoading={submissionStatus === 'loading'}
              />
            )}
            {activeView === 'registerUser' && (
              <RegisterUserForm
              ref={registerUserRef}
                formData={allFormsData.registerUser}
                errors={errors}
                handleChange={(e) => handleFormChange('registerUser', e)}
                handleSubmit={() => handleSubmit('registerUser')}
                handleBlur={handleBlur}
                isLoading={submissionStatus === 'loading'}
              />
            )}
            {activeView === 'registerOng' && (
              <RegisterOngForm
              ref={registerOngRef} // <<< O ELO SENDO ANEXADO
                formData={allFormsData.registerOng}
                errors={errors}
                handleChange={(e) => handleFormChange('registerOng', e)}
                handleSubmit={() => handleSubmit('registerOng')}
                onNextStep={handleOngNextStep }
                handleBlur={handleBlur}
                isLoading={submissionStatus === 'loading'}
                isSubmitting={isSubmitting}
              />
            )}


            </>
              </CSSTransition>
            </SwitchTransition>
            {/* <<< FIM DO RITO DE TRANSIÇÃO >>> */}
            
            <div className={styles.footerLinks}>
              {activeView !== 'registerOng' && (
                <button className={styles.linkButton} onClick={() => setActiveView('registerOng')} disabled={isSubmitting} >
                  Cadastrar ONG
                </button>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
}




export default AuthPage;