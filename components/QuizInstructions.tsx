"use client";
import styles from "./QuizInstructions.module.css";

interface InstructionsProps {
  onStart: () => void;
}

export default function QuizInstructions({ onStart }: InstructionsProps) {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>Reglas del partido</h1>
        <p className={styles.subtitle}>Demuestra cuánto sabes de fútbol <br /> y viaja al Mundial con Kia.</p>
        
        <div className={styles.rulesContainer}>
          <div className={styles.ruleItem}>
            <span className={styles.icon}>⏱️</span>
            <div>
              <p className={styles.ruleTitle}>Tiempo Límite</p>
              <p className={styles.ruleText}>Tienes 30 segundos por pregunta. ¡Sé rápido!</p>
            </div>
          </div>

          <div className={styles.ruleItem}>
            <span className={styles.icon}>⚽</span>
            <div>
              <p className={styles.ruleTitle}>Aciertos</p>
              <p className={styles.ruleText}>Cada respuesta correcta te acerca al mundial.</p>
            </div>
          </div>

          <div className={styles.ruleItem}>
            <span className={styles.icon}>🚫</span>
            <div>
              <p className={styles.ruleTitle}>Sin Retorno</p>
              <p className={styles.ruleText}>Una vez seleccionada una respuesta, no podrás cambiarla.</p>
            </div>
          </div>
        </div>

        <button className={styles.startButton} onClick={onStart}>
          ¡Comenzar partido!
        </button>
      </div>
    </div>
  );
}