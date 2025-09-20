// /**
//  * ID: AUTH-008
//  * File: src/components/Ui/Button/index.jsx
//  * Tipo: Componente de UI (Cadia)
//  * Propósito: Renderiza um botão reutilizável com suporte a estilos customizados.
//  */

// import React from "react";
// import styles from "./Button.module.css";
// import EnvelopeAnimation from "../Animations/EnvelopeAnimation"
// import ProgressBarAnimation from "../Animations/ProgressBarAnimation"

// /**
//  * ID: AUTH-008-COMP
//  * Button — Componente de botão genérico e reutilizável.
//  *
//  * @param {Object} props
//  * @param {React.ReactNode} props.children - Conteúdo do botão (texto, ícones, etc.).
//  * @param {string} [props.className] - Classe CSS opcional para estilização adicional definida pelo pai.
//  * @param {Object} rest - Propriedades extras (ex.: type, onClick, aria-*), repassadas diretamente para o <button>.
//  *
//  * @returns {JSX.Element}
//  */


// // Agora tem 2 tipos de animação nos buttons spinner e envelope, sendo que envelope é um compomente


// function Button({ children, className = '', isLoading, loadingType = 'spinner', ...rest }) {
//   // ID: AUTH-008-L01
//   // finalClassName — Combina o estilo base (styles.Button) com classes adicionais vindas do pai.
//   const finalClassName = `${styles.Button} ${className}`;


//   // Função auxiliar para renderizar a animação correta
//   const renderLoadingAnimation = () => {
//     switch (loadingType) {
//       case 'envelope':
//         return <EnvelopeAnimation />;
//         case 'progress':
//         return <ProgressBarAnimation />;
//       case 'spinner':
//       default:
//         return <div className={styles.loadingSpinner}></div>;
//     }
//   };

  


//   return (
// <button className={finalClassName} disabled={isLoading} {...rest}>
//       {isLoading ? renderLoadingAnimation() : children}
//     </button>
//   );
// }

// export default Button;



import React from "react";
import styles from "./Button.module.css";
import ProgressBarAnimation from "../Animations/ProgressBarAnimation";
import SubmitAnimation from "../Animations/SubmitAnimation";

function Button({ children, className = '', isLoading, loadingType = 'spinner', ...rest }) {
  const finalClassName = `${styles.Button} ${className}`;

  // Se estiver carregando, RENDERIZA A ANIMAÇÃO no lugar do botão.
  if (isLoading) {
    switch (loadingType) {
      case 'progress':
        return <ProgressBarAnimation />;
      case 'submit':
        return <SubmitAnimation />;
      case 'spinner':
      default:
        // O spinner agora também fica em um contêiner para consistência
        return (
          <div className={`${finalClassName} ${styles.loadingContainer}`} disabled>
            <div className={styles.loadingSpinner}></div>
          </div>
        );
    }
  }

  // Se não estiver carregando, renderiza o botão normal.
  return (
    <button className={finalClassName} disabled={isLoading} {...rest}>
      {children}
    </button>
  );
}

export default Button;