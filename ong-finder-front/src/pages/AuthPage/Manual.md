### AUTH-001 — AuthPage | Componente Coordenador ( Mankind - Mestre do Golden Throne)

**Caminho:** `src/AuthPage/AuthPage.jsx`  
**Resumo:** Componente Coordenador ( Mankind - Mestre do Golden Throne) da feature de autenticação — controla qual view é exibida (login, registerUser, registerOng) e mantém estado agregado dos formulários. Não contém validações (essas pertencem aos Componentes de Formulário (Primarcas)).

**IDs e itens importantes para referência:**
- `AUTH-001-H01` — Handler `handleFormChange`: atualiza campos dos formulários; trata `type="file"` e remove erros de campo quando o usuário edita.
- `AUTH-001-H02` — Handler `handleAddressChange`: usado por `AddressForm` para injetar dados de endereço (`cep`, `state`, `city`, `district`, `street`, `number`, `complement`) no formulário alvo.
- `AUTH-001-H03` — Handler `handleSubmit`: handler genérico de submit; atualmente faz `console.log` e `alert` — a validação e envio real ficam nos Componentes de Formulário (Primarcas).
- `AUTH-001-COMP-ALT` — Bloco de layout alternativo (title e subtitle) **comentado** no arquivo. Pode ser reativado para mostrar título/subtítulo dinâmicos conforme `activeView`.
- `AUTH-001-COMP-RETURN` — `ReturnButton` (visível apenas em `registerOng`): botão que faz `setActiveView('login')`.
- `AUTH-001-COMP-TOGGLE` — `AuthToggle` (visível em `login` e `registerUser`): controla troca entre `login` e `registerUser`.
- `AUTH-001-COMP-FP` — Link "Esqueci a senha" (comentado) — placeholder para futura implementação.

**Observações para manutenção:**
- Evitar colocar validações aqui; manter a separação de responsabilidades (Componentes de Formulário (Primarcas) = validação e submissão).
- O `allFormsData` facilita persistência entre trocas de view (ex.: o usuário volta ao login e os dados permanecem).
- Se for migrar para TypeScript, tipar `allFormsData` e os handlers aumentará segurança.

---


### AUTH-002 — LoginForm (Componente de Formulário — Primarcas)

**Caminho:** `src/components/auth/LoginForm/index.jsx`  
**Resumo:** Formulário de login responsável por validar localmente os campos `emailLogin` e `passwordLogin`. Não faz chamadas de API — apenas prepara/valida dados e sinaliza sucesso (console/alert).

**IDs e handlers:**
- `AUTH-002-H01` — `handleChange`  
  - Atualiza `formData` por campo e remove o erro correspondente quando o usuário digita.
- `AUTH-002-H02` — `validate`  
  - Validações locais: `isEmpty` e `isValidEmail` (utilitário em `src/utils/validators.js`). Retorna um objeto `newErrors`.
- `AUTH-002-H03` — `handleSubmit`  
  - Handler genérico de submit. Prevê `event.preventDefault()`, seta os erros e, se não houver, loga os dados e exibe um `alert`. A integração real com serviços/API deve ser feita pela camada de serviços (não aqui).

**Componentes internos / blocos notáveis:**
- `AUTH-002-COMP-SOCIAL` — Bloco de login social (botões customizados com ícones Facebook/Google).
- `AUTH-002-COMP-FP` — Link "Esqueci a senha" (placeholder — implementar rota/fluxo quando disponível).

**Observações de manutenção:**
- Manter as validações simples aqui; caso surja lógica de autenticação mais complexa, mover para um serviço/hook (ex.: `useAuth`) para facilitar testes e reutilização.
- Se migrar para TypeScript, tipar `formData`, `errors` e os handlers aumentará a segurança e autocompletar na IDE.

---

### AUTH-003 — RegisterUserForm (Componente de Formulário — Primarcas - Sanguinius)

**Caminho:** `src/components/auth/RegisterUserForm/index.jsx`  
**Resumo:** Formulário de cadastro de voluntário. Realiza formatação de CPF/telefone via `formatters.js` e validações via `validators.js`. Prepara os dados para envio (a integração real com API/serviço deve ser feita em camada separada).

**IDs e handlers:**
- `AUTH-003-H01` — `handleChange`  
  - Atualiza `formData`, aplica formatadores (`formatCPF`, `formatPhone`) e remove erro do campo quando o usuário edita.
- `AUTH-003-H02` — `validate`  
  - Validação unificada de todos os campos (nome, cpf, birthdate, gender, phone, email, password, password2). Retorna `true` se válido. Observação: nome antigo desta validação era `validateStep1` (agora unificada) — `AUTH-003-COMP-OLDNAME`.
- `AUTH-003-H03` — `handleSubmit`  
  - Handler de submit que chama `validate()` e, em caso de sucesso, loga os dados e sinaliza sucesso (alert). A integração com back-end deve ser adicionada em outra camada.

**Blocos/alternativas notáveis:**
- `AUTH-003-COMP-ALT` — Versão alternativa (comentada) de fluxo em 2 fases:
  - Passo 1: campos pessoais (atualmente renderizados).
  - Passo 2: `AddressForm` para captura de endereço + botões Voltar / Finalizar.
  - Mantida em comentários para facilitar reativação ou A/B testing.

**Observações de manutenção:**
- Se desejar reaplicar o fluxo em 2 fases, reativar o bloco comentado `AUTH-003-COMP-ALT` e implementar `handleNextStep` / lógica de step.
- Para melhor testabilidade e reutilização, considere extrair validações complexas para helpers em `src/utils/validators.js` (já parcialmente usado).
- Ao migrar para TypeScript, tipar `formData`, `errors` e handlers irá prevenir regressões e melhorar autocompletar.

---

### AUTH-004 — RegisterOngForm (Componente de Formulário — Primarcas - Konrad)

**Caminho:** `src/components/auth/RegisterOngForm/index.jsx`  
**Resumo:** Formulário de cadastro de ONG implementado em fluxo de 2 passos:
- Passo 1: dados da organização (nome, CNPJ, categoria, website, logo, telefone, e-mail, senha).
- Passo 2: endereço (capturado via `AddressForm`), com validação final antes do envio.

**IDs e handlers:**
- `AUTH-004-H01` — `handleChange`  
  - Atualiza `formData`, aplica formatadores (`formatCNPJ`, `formatPhone`, `formatCEP`) e suporta `type="file"` para logo. Remove erros do campo ao editar.
- `AUTH-004-H02` — `handleAddressChange`  
  - Recebe dados do `AddressForm` e injeta no `formData`.
- `AUTH-004-H03` — `validateStep1`  
  - Valida os campos do passo 1 (nome da ONG, CNPJ, categoria, telefone, e-mail, senha e confirmação). Retorna `true` se válidos.
- `AUTH-004-H04` — `handleNextStep`  
  - Avança para `step = 2` se `validateStep1()` passar.
- `AUTH-004-H05` — `handleSubmit`  
  - Valida o passo 2 (endereço). Em caso de sucesso, loga os dados e exibe alert (a integração real com API deve ser implementada em camada separada).

**Blocos/alternativas notáveis:**
- `AUTH-004-COMP-ALT` — Fluxo em 2 passos mantido claramente no código (step 1 / step 2). O bloco está ativo por padrão, mas pode ser adaptado para UX alternativo ou A/B testing.

**Observações de manutenção:**
- Formatação de CNPJ/telefone/CEP ocorre no `handleChange`. Se for necessário reutilizar em outros contextos, considere mover formatação para a camada de serviço/hook.
- A validação do endereço é feita no `handleSubmit` do passo final; se preferir validações mais reativas, extraia a lógica de validação de endereço para helpers em `src/utils/validators.js`.
- Ao migrar para TypeScript, tipar `formData`, `errors` e os handlers aumentará segurança e autocompletar na IDE.

---

### AUTH-005 — AuthToggle (Componente Auxiliar — Chapter Master - Luis Dante - Nihilus)

**Caminho:** `src/components/auth/AuthToggle/index.jsx`  
**Resumo:** Componente stateless responsável por alternar a view ativa na página de autenticação (ex.: 'login' e 'registerUser'). Recebe duas props:
- `currentView` (string) — view atualmente ativa.
- `onViewChange` (function) — callback para atualizar a view no componente pai (AuthPage).

**IDs e itens importantes:**
- `AUTH-005-COMP` — Componente principal `AuthToggle`: contém os botões de alternância e deve permanecer sem lógica de negócio.
- `AUTH-005-COMP-ALT` — Bloco comentado para UX/IX alternativo (botão "Cadastro ONG"). Mantido comentado no código para reativação fácil em testes A/B ou alterações de fluxo.

**Observações de manutenção:**
- Componente intencionalmente sem estado (stateless). Qualquer lógica adicional (por exemplo, tracking de eventos de clique) deve ser tratada fora ou via hooks/custom events.
- Ao reativar o botão alternativo (`AUTH-005-COMP-ALT`), garanta que a `AuthPage` suporte corretamente a nova transição (ex.: preservar formData se necessário).


---

### AUTH-006 — ReturnButton (Componente Auxiliar — Chapter Master - Jago Sevatarion)

**Caminho:** `src/components/auth/ReturnButton/index.jsx`  
**Resumo:** Botão stateless usado na AuthPage para retornar à view de login (ex.: quando em cadastro de ONG). Recebe a prop `onReturnClick` (callback) e não contém lógica adicional.

**IDs e itens importantes:**
- `AUTH-006-COMP` — Componente `ReturnButton`: simple button com `type="button"` que aciona `onReturnClick`.

**Observações de manutenção:**
- Manter sem estado; qualquer comportamento adicional (tracking, animação) deve ser aplicado externamente.


---


### AUTH-007 — AddressForm (Componente Compartilhado — Astartes)

**Caminho:** `src/components/shared/AddressForm/index.jsx`  
**Resumo:** Componente compartilhado que renderiza os campos de endereço (CEP, Estado, Cidade, Bairro, Logradouro, Número, Complemento). Consome a API do IBGE para popular selects de Estado e Municípios.

**Props:**
- `addressData` (object) — objeto com os campos de endereço (cep, state, city, district, street, number, complement).
- `handleChange` (function) — handler do componente pai para atualizar `addressData`.
- `errors` (object, opcional) — mapa de erros por campo.

**IDs e pontos importantes:**
- `AUTH-007-E01` — Efeito: busca lista de estados (IBGE) ao montar o componente.
- `AUTH-007-E02` — Efeito: busca cidades quando `addressData.state` muda.
- `AUTH-007-H01` — `handleStateChange`: handler local do select de estado que delega a atualização ao `handleChange` do pai. Comentário: mantido como delegação para preservar fluxo unidirecional (pai controla state).

**Observações de manutenção:**
- O componente **não** mantém o estado do endereço; ele renderiza com base em `addressData` (prop). Isso facilita a reutilização em diferentes formulários.
- Se o comportamento desejado for atualizar opções de cidade antes do pai propagar o novo estado, considere implementar estado local controlado (ex.: `const [selectedState, setSelectedState] = useState(addressData.state)`) e sincronizar com o pai — porém isso requer cuidado para evitar discrepâncias entre pai e filho.
- Em ambientes com limites de requisições, adicionar debounce/cancelamento nas requests (ou cache) melhora a experiência do usuário e reduz chamadas à API.


---


### AUTH-008 — Button (Componente de UI — Cadia)

**Caminho:** `src/components/Ui/Button/index.jsx`  
**Resumo:** Botão genérico e reutilizável. Oferece estilo base e permite extensão de estilos a partir do componente pai. Aceita qualquer atributo nativo de `<button>`.

**Props:**
- `children` (ReactNode) — conteúdo do botão (texto, ícone, etc.).
- `className` (string, opcional) — classe CSS extra para customização específica no pai.
- `...rest` (props extras) — repassados diretamente ao `<button>` (ex.: `type="submit"`, `onClick`, `aria-*`).

**IDs e pontos importantes:**
- `AUTH-008-L01` — Combina `styles.Button` com `className` recebido do pai para permitir customização sem quebrar estilos globais.

**Observações de uso:**
- Padrão de composição: estilos base são definidos em `Button.module.css`, mas cada instância pode receber classes adicionais vindas do pai.
- Exemplo de uso:
  ```jsx
  <Button type="submit" className={styles.enviar}>
    Enviar
  </Button>


---


### AUTH-009 — Input (Componente de UI — Cadia)

**Caminho:** `src/components/Ui/Input/index.jsx`  
**Resumo:** Campo de formulário com label e suporte a estado de erro visual. O prop `error` é utilizado apenas para aplicar classes de estilo e **não** é repassado ao elemento `<input>` (evita warnings por props inválidas no DOM).

**Props:**
- `label` (string) — texto do label associado ao input.
- `id` (string) — id do input (usado pelo label).
- `className` (string, opcional) — classes extras aplicadas ao wrapper.
- `error` (boolean, opcional) — quando true, aplica a classe de erro (`styles.error`).
- `...rest` — props nativas do input (ex.: `type`, `value`, `onChange`, `placeholder`, `aria-*`) repassadas ao elemento `<input>`.

**IDs e pontos importantes:**
- `AUTH-009-COMP` — Componente principal `Input`.
  - `error` é removido do objeto `...rest` para que não seja enviado ao DOM.
  - Mantém separação clara entre lógica de estilo (prop `error`) e atributos válidos de input.

**Observações de manutenção:**
- Para melhorar acessibilidade, pode-se adicionar `aria-invalid={!!error}` no `<input>` quando desejar (sugestão não implementada aqui para não alterar o comportamento original).
- Evite repassar objetos complexos nas props que serão espalhadas (`...rest`) sem filtragem, para prevenir warnings ou atributos inválidos no DOM.


---

### AUTH-010 — Select (Componente de UI — Cadia)

**Caminho:** `src/components/Ui/Select/index.jsx`  
**Resumo:** Select genérico e reutilizável com label e suporte a estado de erro visual. A prop `error` é usada apenas para aplicar classe de estilo e **não** é repassada ao DOM.

**Props:**
- `label` (string) — texto do label associado ao select.
- `id` (string) — id do select (usado pelo label).
- `options` (Array) — lista de opções no formato `{ value, label }`.
- `className` (string, opcional) — classes extras aplicadas ao wrapper.
- `error` (boolean, opcional) — quando true, aplica a classe de erro.
- `...rest` — props nativas do select (ex.: `value`, `onChange`, `disabled`, `aria-*`) repassadas ao elemento `<select>`.

**IDs e pontos importantes:**
- `AUTH-010-COMP` — Componente `Select`: `error` é removido de `...rest` para evitar warnings no DOM.
- Renderiza cada opção com `key` baseado em `option.value || option.label`.

**Observações de manutenção:**
- Para acessibilidade, considere uso de `aria-invalid={!!error}` no `<select>` quando `error` for true (sugestão, não implementada aqui para não alterar comportamento original).
- Evite passar objetos complexos através de `...rest` sem filtragem para prevenir atributos inválidos no DOM.



---

### AUTH-011 — formatters.js (Utils / Codex)

**Caminho:** `src/utils/formatters.js`  
**Resumo:** Conjunto de funções de formatação reutilizáveis utilizadas pelos formulários (por exemplo: formatCPF, formatCNPJ, formatCEP, formatPhone). Faz parte do “Codex” (utilitários compartilhados).

**Funções exportadas:**
- `formatCPF(value)` — formata para `xxx.xxx.xxx-xx`. Limita a 11 dígitos.
- `formatCNPJ(value)` — formata para `xx.xxx.xxx/xxxx-xx`. Limita a 14 dígitos.
- `formatCEP(value)` — formata para `xx.xxx-xxx`. Limita a 8 dígitos.
- `formatPhone(value)` — formata telefone para `(xx) xxxx-xxxx` ou `(xx) xxxxx-xxxx` dependendo do comprimento.

**Interno:**
- `getNumericValue(value)` — remove caracteres não numéricos; usado internamente por todas as formatações.

**IDs e pontos importantes:**
- `AUTH-011` — Arquivo `formatters.js` (Codex).
- Recomenda-se manter estas funções puras e sem efeitos colaterais para facilitar testes unitários.
- Se o projeto migrar para TypeScript, tipar os parâmetros/retornos (ex.: `value: string`) facilita manutenção.

**Observações de manutenção:**
- Validações (ex.: verificar CPF/CNPJ válidos) **não** devem ficar aqui; esta camada é apenas formatação. Validações pertencem ao `validators.js`.
- Para lidar com formatos locais/internacionais diferentes, considerar extrair estratégia de formatação (ex.: strategy pattern) ou usar biblioteca dedicada, se o projeto crescer.


---


### AUTH-012 — validators.js (Utils / Codex)

**Caminho:** `src/utils/validators.js`  
**Resumo:** Coleção de funções de validação usadas pelos formulários da feature (verificação de campos obrigatórios, formato de e-mail, CPF/CNPJ, força de senha, checagem de data de nascimento etc.). Código antigo comentado removido para limpeza.

**Funções exportadas:**
- `isEmpty(value)` — retorna `true` para `null`, `undefined` ou strings vazias/cheias de espaços.
- `isValidEmail(email)` — valida formato básico de e-mail.
- `isPasswordMatching(password, confirmPassword)` — checa igualdade de duas senhas (retorna false se qualquer uma estiver vazia).
- `isValidCPF(cpf)` — valida CPF usando algoritmo dos dígitos verificadores.
- `isValidCNPJ(cnpj)` — valida CNPJ incluindo cálculo dos dígitos verificadores.
- `isPasswordStrong(password)` — verifica comprimento mínimo (>= 8).
- `isValidBirthdate(dateString)` — valida data: não vazia, formato válido, não futura e não indicando idade > 120 anos.

**IDs e pontos importantes:**
- `AUTH-012` — Arquivo `validators.js` (Codex).
- Mantivemos funções puras e sem efeitos colaterais para facilitar testes unitários.
- Caso necessário, mova regras locais ou mensagens de erro para uma camada de apresentação (componentes) ou para um arquivo de mensagens para i18n.

**Observações de manutenção:**
- Validações que dependem de regras de negócio (ex.: aceitação de CPFs/CNPJs estrangeiros, diferentes políticas de senha) podem evoluir; mantenha o arquivo organizado e coberto por testes.
- Ao migrar para TypeScript, tipar entradas/saídas aumenta segurança e autocompletar da IDE.
