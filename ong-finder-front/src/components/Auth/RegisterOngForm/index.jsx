// Em: src/components/auth/RegisterOngForm/index.jsx

import React, { useState, useEffect } from 'react';

import { Image } from 'react-feather';

import styles from './RegisterOngForm.module.css';

// import Stepper from '../../Ui/Stepper';
import Stepper from '../../Ui/Stepper';

import Input from '../../Ui/Input';
import Button from '../../Ui/Button';
import Select from '../../Ui/Select';
import AddressForm from '../../shared/AddressForm';
import PasswordInput from '../../Ui/PasswordInput';

import { formatCNPJ, formatPhone, formatCEP } from '../../../utils/formatters';

const ongCategories = [ 
  { value: '', label: 'Selecione uma categoria' },
  { value: 'animal', label: 'Proteção Animal' },
  { value: 'ambiente', label: 'Meio Ambiente' },
  { value: 'saude', label: 'Saúde' },
  { value: 'criancas', label: 'Crianças e Adolescentes' },
  { value: 'educacao', label: 'Educação' },
  { value: 'direitos-humanos', label: 'Direitos Humanos' },
  { value: 'assistencia-social', label: 'Assistência Social' },
  { value: 'cultura', label: 'Cultura' },
  { value: 'outra', label: 'Outra' },
];



// <<< O COMPONENTE AGORA RECEBE TUDO O QUE PRECISA VIA PROPS
// function RegisterOngForm({ formData, errors, handleChange, handleSubmit, onNextStep, handleBlur, isLoading, isSubmitting    }) {
const RegisterOngForm = React.forwardRef(({ formData, errors, handleChange, handleSubmit, onNextStep, handleBlur, isLoading, isSubmitting}, ref) => {
  // Estado local apenas para a UI (passo e preview)
  const [step, setStep] = useState(1);
  const [logoPreview, setLogoPreview] = useState(null);
  const steps = ['Dados da ONG', 'Endereço'];

  // <<< FUNÇÃO INTERMEDIÁRIA PARA MÁSCARAS E PREVIEW
  const handleLocalChange = (event) => {
    const { name, value, type, files } = event.target;

    // 1. Lógica de preview da logo (não modifica o evento, apenas o estado local)
    if (type === 'file' && name === 'logo') {
      const file = files ? files[0] : null;
      if (logoPreview) {
        URL.revokeObjectURL(logoPreview);
      }
      setLogoPreview(file ? URL.createObjectURL(file) : null);
    } else {
      // 2. Aplica máscaras MODIFICANDO DIRETAMENTE o valor no evento
      //    Isso é feito apenas para inputs que não são de arquivo.
      if (name === 'cnpj') { event.target.value = formatCNPJ(value); }
      if (name === 'phone') { event.target.value = formatPhone(value); }
      if (name === 'cep') { event.target.value = formatCEP(value); }
    }
    
    // 3. Passa o evento original (agora modificado) para a AuthPage.
    //    Esta abordagem garante que todas as propriedades do evento (como 'files')
    //    sejam preservadas, curando a paralisia.
    handleChange(event);
  };
  
  const handleRemoveLogo = () => {
    if (logoPreview) { URL.revokeObjectURL(logoPreview); }
    setLogoPreview(null);
    const fakeEvent = { target: { name: 'logo', value: null, type: 'file', files: [] } };
    handleChange(fakeEvent);
  };

  useEffect(() => {
    return () => { if (logoPreview) { URL.revokeObjectURL(logoPreview); } };
  }, [logoPreview]);
  
  const handleStepAdvance = () => {
    if (onNextStep()) { setStep(2); }
  };
  
  const onFormSubmit = (event) => {
    event.preventDefault();
    handleSubmit();
  };




  return (
    <form className={styles.formContainer} onSubmit={onFormSubmit} noValidate>


      <h1>Cadastre sua ONG</h1>
      <p>Registre sua organização para se conectar com voluntários e ampliar seu impacto.</p>

      <div className={styles.stepperWrapper}>
       <Stepper steps={steps} currentStep={step} />
       </div>
      
      {step === 1 && (
        <>
          <div className={styles.formGrid}>
            <div className={styles.formField}>
              <Input
                label="Nome da ONG"
                type="text"
                id="ong-name"
                name="ongName"
                placeholder="nome da organização"
                value={formData.ongName}
                onChange={handleLocalChange} // <<< USA A FUNÇÃO LOCAL
                onBlur={handleBlur}          // <<< onBlur RESTAURADO
              />
              <div className={styles.errorContainer}>
              {errors.ongName && <p className={styles.error}>{errors.ongName}</p>}
              </div>
            </div>

            <div className={styles.formField}>
              <Input
                label="CNPJ"
                type="text"
                id="cnpj"
                name="cnpj"
                placeholder="CNPJ valido"
                value={formData.cnpj}
                onChange={handleLocalChange} // <<< USA A FUNÇÃO LOCAL
                onBlur={handleBlur}          // <<< onBlur RESTAURADO
              />
              <div className={styles.errorContainer}>
              {errors.cnpj && <p className={styles.error}>{errors.cnpj}</p>}
              </div>
            </div>

            <div className={styles.formField}>
              <Select
                label="Categoria"
                id="ong-category"
                name="category"
                options={ongCategories}
                value={formData.category}
                onChange={handleLocalChange} // <<< USA A FUNÇÃO LOCAL
                onBlur={handleBlur}          // <<< onBlur RESTAURADO
              />
              <div className={styles.errorContainer}>
              {errors.category && <p className={styles.error}>{errors.category}</p>}
              </div>
            </div>

            <div className={styles.formField}>
              <Input
                label="Website (opcional)"
                id="ong-website"
                name="website"
                type="url"
                placeholder="site institucional (opcional)"
                value={formData.website}
                onChange={handleLocalChange} // <<< USA A FUNÇÃO LOCAL
                onBlur={handleBlur}          // <<< onBlur RESTAURADO
              />
              <div className={styles.errorContainer}>
              {errors.website && <p className={styles.error}>{errors.website}</p>}
              </div>
            </div>

            <div className={styles.formField}>
              <label htmlFor="ong-logo" className={styles.labelFoto}>Logo (opcional)</label>

              {/* O input real agora está oculto, mas ainda faz todo o trabalho. */}
              <input
                id="ong-log" // Um ID único é crucial
                name="logo"
                type="file"
                accept="image/*"
                onChange={handleLocalChange}
                className={styles.fileInputHidden} // Classe para ocultá-lo
              />

              {/* Este é o nosso botão falso (um label) que o usuário verá e clicará. */}
              <label htmlFor="ong-log" className={styles.fileInputLabel}>
                Escolher arquivo  <span><Image size={17} /></span>
              </label>

              
              

              {/* Exibe o nome do arquivo se ele existir, ou o texto padrão */}
              <span className={styles.fileName}>
                {formData.logo ? formData.logo.name : 'Nenhum arquivo escolhido'}
              </span>

              <div className={styles.errorContainer}>
                {errors.logo && <p className={styles.error}>{errors.logo}</p>}
              </div>

              {/* O preview da imagem continua funcionando da mesma forma */}
              {logoPreview && (
                <div className={styles.previewContainer}>
                  <img src={logoPreview} alt="Pré-visualização da logo" className={styles.logoPreview} />
                  <button type="button" onClick={handleRemoveLogo} className={styles.removeButton}>
                    Remover Imagem
                  </button>
                </div>
              )}
            </div>
            
            <div className={styles.formField}>
              <Input
                label="Telefone"
                id="ong-phone"
                name="phone"
                type="tel"
                placeholder="telefone da organização"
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
                label="E-mail de Contato"
                id="ong-email"
                name="email"
                type="email"
                placeholder="ong@email.com"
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
                id="ong-password"
                name="password"
                type="password"
                placeholder="senha da ONG"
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
                label="Confirmação de Senha"
                id="ong-password2"
                name="password2"
                type="password"
                placeholder="senha de ONG"
                value={formData.password2}
                onChange={handleLocalChange} // <<< USA A FUNÇÃO LOCAL
                onBlur={handleBlur}          // <<< onBlur RESTAURADO
              />
              <div className={styles.errorContainer}>
              {errors.password2 && <p className={styles.error}>{errors.password2}</p>}
              </div>
            </div>
          </div>
          <Button type="button" onClick={handleStepAdvance}>
            Próximo
          </Button>
        </>
      )}

      {step === 2 && (
        <>
          <AddressForm 
      addressData={formData}
      handleChange={handleLocalChange}
      errors={errors}
      handleBlur={handleBlur} // <<< ADICIONE ESTA LINHA PARA PASSAR A ORDEM 
          />
          <div className={styles.formGrid}>
            <Button type="button" variant="secondary" onClick={() => setStep(1)} disabled={isSubmitting}>
              Voltar
            </Button>
            <Button type="submit" isLoading={isLoading} loadingType="submit" >Finalizar Cadastro</Button>
          </div>
        </>
      )}
    </form>
  );
});

export default RegisterOngForm;