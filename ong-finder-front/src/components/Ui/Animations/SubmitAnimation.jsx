// src/components/Ui/Animations/SubmitAnimation.jsx
import React, { useState, useEffect, useRef } from "react";
import styles from "./SubmitAnimation.module.css";

/**
 * Componente sincronizado: todos os timings são controlados pelo JS
 * e as transições CSS relevantes recebem `style.transition` dinamicamente
 * para que reduzir tProgressDuration efetivamente reduza o tempo visual.
 */
export default function SubmitAnimation() {
  // --- CONFIG: ajuste aqui os tempos (em ms) para totalizar o que quiser ---
  const tHideText = 50;
  const tMorphStart = 100;
  const tMorphDuration = 400;    // se quiser um morph mais rápido, diminua
  const tProgressDuration = 600; // **EXPERIMENTE AQUI** (ex.: 600 < 1000)
  const tAfterProgressDelay = 1;
  const tToCircleDuration = 700;
  const tDrawDuration = 200;
  const preDrawOffset = 120; // começa a desenhar o check X ms antes do final do toCircle

  // --- não mexer abaixo se não souber o que está fazendo ---
  const [stage, setStage] = useState("idle");
  const pathRef = useRef(null);
  const progressRef = useRef(null);
  const buttonRef = useRef(null);
  const timeoutsRef = useRef([]);

  useEffect(() => {
    const path = pathRef.current;
    const progress = progressRef.current;
    const button = buttonRef.current;
    if (!path || !progress || !button) return;

    // prepara stroke
    const len = path.getTotalLength();
    path.style.strokeDasharray = len;
    path.style.strokeDashoffset = len;
    path.style.opacity = "0";
    path.style.transition = "opacity 120ms linear, stroke-dashoffset 200ms ease-in-out";

    // Definimos as transições dinamicamente para que o CSS utilize os timings que queremos.
    // Progress bar width duration:
    progress.style.transition = `width ${tProgressDuration}ms linear, height ${tToCircleDuration}ms ease, border-radius ${tToCircleDuration}ms ease, background-color 200ms`;

    // Button morph duration:
    button.style.transition = `width ${tMorphDuration}ms cubic-bezier(.22,.94,.32,1), height ${tMorphDuration}ms cubic-bezier(.22,.94,.32,1), border-radius ${tMorphDuration}ms cubic-bezier(.22,.94,.32,1), opacity 200ms ease`;

    // Circle to final size transition already coberto pela progress transition (height/width)
    // Calcula timestamps absolutos
    const t1 = tHideText;
    const t2 = tMorphStart;
    const t3 = t2 + tMorphDuration;            // morph end -> progress start
    const t4 = t3 + tProgressDuration;         // progress end -> collapse
    const t5 = t4 + tAfterProgressDelay;       // toCircle start
    const t6 = t5 + tToCircleDuration;         // toCircle end
    const t7 = t6 + tDrawDuration;             // final done

    // drawStart: iniciamos o desenho um pouco antes do fim do toCircle
    const drawStart = Math.max(t6 - preDrawOffset, t5 + 20);

    // limpa timeouts anteriores (caso remonte)
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];

    // sequencia de alterações de estado (cada timeout usa timestamp absoluto)
    timeoutsRef.current.push(setTimeout(() => setStage("textHidden"), t1));
    timeoutsRef.current.push(setTimeout(() => setStage("morph"), t2));
    timeoutsRef.current.push(setTimeout(() => setStage("progress"), t3));
    timeoutsRef.current.push(setTimeout(() => setStage("collapse"), t4));
    timeoutsRef.current.push(setTimeout(() => setStage("toCircle"), t5));

    // No momento do progresso -> para acionar visuais, setamos classes e estilos:
    // (Note: ao mudar o "stage" as classes do JSX irão aplicar; aqui apenas garantimos
    //  que a transição CSS tem a duração certa — já definido acima.)

    // draw (expondo e desenhando o check)
    timeoutsRef.current.push(setTimeout(() => {
      setStage("draw");
      path.style.opacity = "1";
      // pequeno atraso para garantir pintura antes de alterar strokeDashoffset (20ms)
      setTimeout(() => {
        path.style.strokeDashoffset = "0";
      }, 20);
    }, drawStart));

    // final
    timeoutsRef.current.push(setTimeout(() => {
      setStage("done");
    }, t7));

    // cleanup
    return () => {
      timeoutsRef.current.forEach(clearTimeout);
      timeoutsRef.current = [];
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // roda somente na montagem

  // classes derivadas
  const isTextHidden = stage !== "idle";
  const isMorphed = ["morph", "progress", "collapse", "toCircle", "draw", "done"].includes(stage);
  const isCollapsed = stage === "collapse";
  const isProgressing = stage === "progress";
  const isToCircle = ["toCircle", "draw", "done"].includes(stage);
  const isHidden = ["toCircle", "draw", "done"].includes(stage);

  return (
    <div className={styles.wrapper}>
      <div
        ref={buttonRef}
        className={`${styles.button} ${isMorphed ? styles.buttonMorphed : ""} ${isCollapsed ? styles.buttonCollapsed : ""} ${isHidden ? styles.buttonHidden : ""}`}
      >
        <div className={`${styles.text} ${isTextHidden ? styles.textHidden : ""}`}>
          {stage === "idle" ? "Cadastrar" : ""}
        </div>
      </div>

      <div
        ref={progressRef}
        className={`${styles.progressBar} ${isProgressing ? styles.progressGrowing : ""} ${isToCircle ? styles.progressCircle : ""}`}
      />

      <svg className={styles.checkSvg} viewBox="0 0 25 30" aria-hidden="true">
        <path ref={pathRef} className={styles.check} d="M2,19.2C5.9,23.6,9.4,28,9.4,28L23,2" />
      </svg>
    </div>
  );
}
