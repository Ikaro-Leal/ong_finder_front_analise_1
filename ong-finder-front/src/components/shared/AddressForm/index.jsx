/**
 * ID: AUTH-007
 * File: src/components/shared/AddressForm/index.jsx
 * Tipo: Componente Compartilhado (Astartes)
 * Propósito: Captura e exibe campos de endereço reutilizáveis.
 *
 * Observações gerais:
 * - Consome API pública do IBGE para popular selects de Estado e Município.
 * - Recebe `addressData`, `handleChange` (delegado ao pai) e `errors`.
 * - Implementações:
 *    - AbortController para cancelar requisições pendentes ao desmontar ou trocar estado.
 *    - Loading states (isLoadingStates / isLoadingCities) para feedback ao usuário.
 *    - Error states (errorStates / errorCities) para erros de fetch (mensagens amigáveis).
 *    - Cache básico em memória (useRef) para evitar chamadas repetidas durante a sessão.
 * - A responsabilidade de validação/estado do formulário permanece no componente pai.
 * - Recomendação de acessibilidade: quando exibir mensagens de erro, inclua
 *   elementos com id `${fieldId}-error` e role="alert" para leitores de tela.
 */

import React, { useState, useEffect, useRef } from 'react';

import styles from './AddressForm.module.css';

import Input from '../../Ui/Input';
import Select from '../../Ui/Select';

/**
 * ID: AUTH-007-COMP
 * AddressForm — campos de endereço reutilizáveis.
 *
 * @param {{ addressData: Object, handleChange: Function, errors?: Object }} props
 * @param {Object} props.addressData - Objeto com os campos: cep, state, city, district, street, number, complement
 * @param {Function} props.handleChange - Handler delegando alteração ao componente pai (onChange dos inputs/selects)
 * @param {Object} [props.errors] - Objeto com mensagens de erro por campo { cep: '...', state: '...', ... }
 *
 * @returns {JSX.Element}
 */
function AddressForm({ addressData, handleChange, errors = {}, handleBlur }) {
  // Opções locais para estados e cidades (para popular selects)
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);

  // Loading / error states para feedback e controle de UI
  const [isLoadingStates, setIsLoadingStates] = useState(false);
  const [isLoadingCities, setIsLoadingCities] = useState(false);

  const [errorStates, setErrorStates] = useState(null);
  const [errorCities, setErrorCities] = useState(null);

  // Cache simples em memória para reduzir número de requests repetidos
  // statesCacheRef.current: array de options para estados
  // citiesCacheRef.current: objeto { [stateSigla]: [ {value,label}, ... ] }
  const statesCacheRef = useRef(null);
  const citiesCacheRef = useRef({});

  // Derivado do prop addressData — quando o pai atualiza `addressData.state`,
  // o efeito abaixo será reexecutado para buscar as cidades desse estado.
  const selectedState = addressData.state;

  // --- EFEITO: buscar lista de estados (IBGE) com cache e AbortController ---
  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    const loadStates = async () => {
      setIsLoadingStates(true);
      setErrorStates(null);

      try {
        // Usa cache se disponível
        if (statesCacheRef.current) {
          if (isMounted) setStates(statesCacheRef.current);
          return;
        }

        const res = await fetch(
          'https://servicodados.ibge.gov.br/api/v1/localidades/estados?orderBy=nome',
          { signal: controller.signal }
        );

        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }

        const data = await res.json();
        const stateOptions = data.map((uf) => ({ value: uf.sigla, label: uf.nome }));

        if (isMounted) {
          setStates(stateOptions);
          // armazena em cache para reutilização
          statesCacheRef.current = stateOptions;
        }
      } catch (err) {
        // Ignora abort; para outros erros, registra mensagem e limpa options se necessário
        if (err.name !== 'AbortError') {
          setErrorStates('Erro ao carregar estados.');
          console.error('Erro ao buscar estados:', err);
        }
      } finally {
        if (isMounted) setIsLoadingStates(false);
      }
    };

    loadStates();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, []);

  // --- EFEITO: buscar cidades quando o estado selecionado mudar (cache + abort) ---
  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    const loadCities = async () => {
      setIsLoadingCities(true);
      setErrorCities(null);

      try {
        if (!selectedState) {
          // limpa lista de cidades se nenhum estado selecionado
          if (isMounted) setCities([]);
          return;
        }

        // Usa cache se já carregado anteriormente para esse estado
        if (citiesCacheRef.current[selectedState]) {
          if (isMounted) setCities(citiesCacheRef.current[selectedState]);
          return;
        }

        const res = await fetch(
          `https://servicodados.ibge.gov.br/api/v1/localidades/estados/${selectedState}/municipios`,
          { signal: controller.signal }
        );

        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }

        const data = await res.json();
        const cityOptions = data.map((city) => ({ value: city.nome, label: city.nome }));

        if (isMounted) {
          setCities(cityOptions);
          // armazena no cache por sigla de estado
          citiesCacheRef.current[selectedState] = cityOptions;
        }
      } catch (err) {
        if (err.name !== 'AbortError') {
          setErrorCities('Erro ao carregar cidades.');
          console.error('Erro ao buscar cidades:', err);
          if (isMounted) setCities([]);
        }
      } finally {
        if (isMounted) setIsLoadingCities(false);
      }
    };

    loadCities();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [selectedState]);

  /**
   * ID: AUTH-007-H01
   * handleStateChange — handler local simples para o select de estado.
   * Observação: não mantém estado local de 'selectedState'; delega a atualização
   * ao handler do pai (`handleChange`) que atualiza `addressData` no componente pai.
   *
   * @param {Event} event - Evento onChange do select de estado
   * @returns {void}
   */
  const handleStateChange = (event) => {
    // Delegamos ao pai para manter fonte única de verdade (lift state up).
    handleChange(event);
  };

return (
  <>
    <h3 className={styles.sectionTitle}>Endereço da ONG</h3>

    <div className={styles.formGrid}>
      <div className={styles.formField}>
        <Input
          label="CEP"
          id="cep"
          name="cep"
          placeholder="CEP da ONG"
          value={addressData.cep}
          onChange={handleChange}
          onBlur={handleBlur} // <<< onBlur aplicado
        />
        <div className={styles.errorContainer}>
          {errors.cep && <p className={styles.errorText}>{errors.cep}</p>}
        </div>
      </div>

      <div className={styles.formField}>
        <Select
          label="Estado"
          id="state"
          name="state"
          value={addressData.state}
          onChange={handleStateChange}
          onBlur={handleBlur} // <<< onBlur aplicado
          options={[
            { value: '', label: isLoadingStates ? 'Carregando...' : 'Selecione...' },
            ...states
          ]}
          disabled={isLoadingStates || !!errorStates}
        />
        <div className={styles.errorContainer}>
          {errors.state && <p className={styles.errorText}>{errors.state}</p>}
          {errorStates && <p className={styles.errorText}>{errorStates}</p>}
        </div>
      </div>

      <div className={styles.formField}>
        <Select
          label="Cidade"
          id="city"
          name="city"
          value={addressData.city}
          onChange={handleChange}
          onBlur={handleBlur} // <<< onBlur aplicado
          options={[
            { value: '', label: isLoadingCities ? 'Carregando...' : 'Selecione...' },
            ...cities
          ]}
          disabled={isLoadingCities || cities.length === 0 || !!errorCities}
        />
        <div className={styles.errorContainer}>
          {errors.city && <p className={styles.errorText}>{errors.city}</p>}
          {errorCities && <p className={styles.errorText}>{errorCities}</p>}
        </div>
      </div>

      <div className={styles.formField}>
        <Input
          label="Bairro"
          id="district"
          name="district"
          placeholder="bairro da ONG"
          value={addressData.district}
          onChange={handleChange}
          onBlur={handleBlur} // <<< onBlur aplicado
        />
        <div className={styles.errorContainer}>
          {errors.district && <p className={styles.errorText}>{errors.district}</p>}
        </div>
      </div>

      <div className={styles.formField}>
        <Input
          label="Logradouro"
          id="street"
          name="street"
          placeholder="logradouro da ONG"
          value={addressData.street}
          onChange={handleChange}
          onBlur={handleBlur} // <<< onBlur aplicado
        />
        <div className={styles.errorContainer}>
          {errors.street && <p className={styles.errorText}>{errors.street}</p>}
        </div>
      </div>

      <div className={styles.formField}>
        <Input
          label="Número"
          id="number"
          name="number"
          placeholder="número da ONG"
          value={addressData.number}
          onChange={handleChange}
          onBlur={handleBlur} // <<< onBlur aplicado
        />
        <div className={styles.errorContainer}>
          {errors.number && <p className={styles.errorText}>{errors.number}</p>}
        </div>
      </div>

      <div className={styles.formField}>
        <Input
          label="Complemento (opcional)"
          id="complement"
          name="complement"
          placeholder="complemento (opcional)"
          value={addressData.complement}
          onChange={handleChange}
          // Complemento é opcional, então não precisa de onBlur
        />
      </div>
    </div>
  </>
);

}

export default AddressForm;
