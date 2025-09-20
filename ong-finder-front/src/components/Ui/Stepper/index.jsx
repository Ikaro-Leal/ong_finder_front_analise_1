// Em: src/components/Ui/Stepper/index.jsx

import React from 'react';
import { Check } from 'react-feather';
import styles from './Stepper.module.css';

function Stepper({ steps, currentStep }) {
  return (
    <div className={styles.stepperContainer}>
      {steps.map((stepName, index) => {
        const stepNumber = index + 1;
        const isCompleted = currentStep > stepNumber;
        const isActive = currentStep === stepNumber;

        // O grupo agora contém a etapa e sua linha conectora
        const stepGroupClasses = `
          ${styles.stepGroup}
          ${isCompleted ? styles.completed : ''}
        `;

        const stepItemClasses = `
          ${styles.stepItem}
          ${isActive ? styles.active : ''}
        `;

        return (
          <div className={stepGroupClasses.trim()} key={stepName}>
    <div className={styles.contentWrapper}>
            <div className={stepItemClasses.trim()}>
              <div className={styles.stepCounter}>
                {isCompleted ? <Check size={22} /> : stepNumber}
              </div>
              <div className={styles.stepName}>{stepName}</div>
            </div>
    </div>
            {stepNumber < steps.length && (
              <div className={styles.connector}>
                <div className={styles.connectorLine}></div>
              </div>
            )}

          </div>
        );
      })}
    </div>
  );
}

export default Stepper;