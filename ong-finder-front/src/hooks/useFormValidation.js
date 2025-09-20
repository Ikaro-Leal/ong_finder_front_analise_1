import { useState, useCallback } from 'react';
import {
  isEmpty,
  isValidCNPJ,
  isValidCPF, // <<< ADICIONE ESTA LINHA
  isValidEmail,
  isPasswordStrong,
  isPasswordMatching,
  validateFile,
  isValidPhone,
  isValidURL,
} from '../utils/validators'; // Ajuste o caminho se necessário

// Nosso novo Custom Hook
export const useFormValidation = (formData) => {
  const [errors, setErrors] = useState({});

  const fileOptions = {
    maxSizeMB: 2,
    allowedTypes: ['image/jpeg', 'image/png', 'image/svg+xml'],
  };

  // Usamos useCallback para otimizar, garantindo que a função não seja recriada a cada renderização
const validateField = useCallback((name, value) => {
    switch (name) {
      // <<< ADIÇÃO AQUI
      case 'userName': // <<< ATUALIZE AQUI
        if (isEmpty(value)) return 'Nome do usuário é obrigatório.';
        if (value.trim().length < 3) return 'O nome deve ter pelo menos 3 caracteres.';
        break;  
      // >>> FIM DA ADIÇÃO
      case 'ongName': // <<< ATUALIZE AQUI
        if (isEmpty(value)) return 'Nome da ONG é obrigatório.';
        if (value.trim().length < 3) return 'O nome deve ter pelo menos 3 caracteres.';
        break;
      case 'cnpj':
        if (isEmpty(value)) return 'CNPJ é obrigatório.';
        if (!isValidCNPJ(value)) return 'CNPJ inválido.';
        break;
      case 'category':
        if (isEmpty(value)) return 'Categoria é obrigatória.';
        break;
        // <<< NOVAS REGRAS DE VALIDAÇÃO AQUI
      case 'cpf':
        if (isEmpty(value)) return 'CPF é obrigatório.';
        if (!isValidCPF(value)) return 'CPF inválido.';
        break;

        case 'website':
        if (!isValidURL(value)) return 'Por favor, insira uma URL válida (ex: https://site.com).';
        break;
        
      case 'birthdate':
  if (isEmpty(value)) return 'Data de nascimento é obrigatória.';

  if (!/^\d{2}\/\d{2}\/\d{4}$/.test(value)) {
    return 'Use o formato DD/MM/AAAA.';
  }

  const [day, month, year] = value.split('/').map(Number);

  // ------------------ CORREÇÃO AQUI ------------------
  // 1) Validação explícita para 29/02 usando regra de ano bissexto.
  //    Isso evita confiar apenas na "correção" do Date, que pode mascarar erros.
  const isLeapYear = (y) => (y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0));
  if (month === 2 && day === 29 && !isLeapYear(year)) {
    return 'Data inválida (ex: 29/02/2000).';
  }

  // 2) Construção do Date em UTC para validar os componentes com segurança
  //    (evita problemas de timezone/DST que às vezes fazem o Date "rodar" o dia/mês).
  const birthDateUTC = new Date(Date.UTC(year, month - 1, day));
  if (
    birthDateUTC.getUTCFullYear() !== year ||
    birthDateUTC.getUTCMonth() !== month - 1 ||
    birthDateUTC.getUTCDate() !== day
  ) {
    return 'Data inválida (ex: 29/02/2000).';
  }
  // ---------------------------------------------------

  // Usamos uma data local (sem horário) para comparações com "hoje" e cálculo de idade.
  const birthDate = new Date(year, month - 1, day);
  birthDate.setHours(0, 0, 0, 0);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (birthDate > today) {
    return 'A data de nascimento não pode ser uma data futura.';
  }

  let age = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }

  if (age < 18) {
    return 'Você deve ter pelo menos 18 anos.';
  }
  if (age > 120) {
    return 'Data de nascimento inválida.';
  }
  break;


      case 'gender':
        if (isEmpty(value)) return 'Gênero é obrigatório.';
        break;
      // >>> FIM DAS NOVAS REGRAS
      case 'phone':
        if (isEmpty(value)) return 'Telefone é obrigatório.';
        // <<< ADICIONE ESTA VERIFICAÇÃO
        if (!isValidPhone(value)) return 'Telefone inválido. Deve conter 11 dígitos (DDD + número).';
        break;
      case 'email':
        if (isEmpty(value)) return 'E-mail é obrigatório.';
        if (!isValidEmail(value)) return 'E-mail inválido.';
        break;
      case 'password':
        if (isEmpty(value)) return 'Senha é obrigatória.';
        if (!isPasswordStrong(value)) return 'A senha deve ter no mínimo 8 caracteres.';
        break;
      case 'password2':
        if (isEmpty(value)) return 'Confirmação de senha é obrigatória.';
        if (!isPasswordMatching(formData.password, value)) return 'As senhas não coincidem.';
        break;
      case 'logo':
        if (value) {
          const { valid, message } = validateFile(value, fileOptions);
          if (!valid) return message;
        }
        break;
      case 'cep':
        if (isEmpty(value)) return 'CEP é obrigatório.';
        // Adicionar validação de formato de CEP se desejar
        break;
      case 'state':
        if (isEmpty(value)) return 'Estado é obrigatório.';
        break;
      case 'city':
        if (isEmpty(value)) return 'Cidade é obrigatória.';
        break;
      case 'district':
        if (isEmpty(value)) return 'Bairro é obrigatório.';
        break;
      case 'street':
        if (isEmpty(value)) return 'Logradouro é obrigatório.';
        break;
      case 'number':
        if (isEmpty(value)) return 'Número é obrigatório.';
        break;
      // 'complement' é opcional, então não precisa de validação 'isEmpty'.

      default:
        return null;
    }
    return null;
  }, [formData.password]); // Dependemos de formData.password para a validação de password2

  const handleBlur = (event) => {
    const { name, value } = event.target;
    const error = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };
  
  const validateForm = (fieldsToValidate) => {
    const newErrors = {};
    fieldsToValidate.forEach(fieldName => {
        const error = validateField(fieldName, formData[fieldName]);
        if (error) {
            newErrors[fieldName] = error;
        }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // O Hook retorna as ferramentas que o componente irá usar
  return {
    errors,
    setErrors,
    handleBlur, // A função handleBlur do hook (se ainda existir, pode ser removida se não usada)
    validateForm,
    validateField, // <<< ADICIONE ESTA LINHA PARA EXPORTAR A FUNÇÃO
  };
};