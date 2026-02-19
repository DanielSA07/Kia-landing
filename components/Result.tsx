"use client";
import styles from "./Result.module.css";
import { questions } from "./Quiz"; // Importamos las preguntas para comparar

export default function Result({ user, answers }: { user: any, answers: string[] }) {
  // Lógica de validación
  const score = questions.reduce((acc, curr, idx) => {
    return curr.a === answers[idx] ? acc + 1 : acc;
  }, 0);

  const getMessage = () => {
    if (score === questions.length) return "¡GOLAZO! Eres un experto mundialista.";
    if (score >= 3) return "¡Buen partido! Tienes grandes conocimientos.";
    return "Sigue entrenando. ¡La próxima será mejor!";
  };

  return (
    <div className={styles.card}>
      <h1 className={styles.title}>RESULTADO DEL VAR</h1>
      <p className={styles.userName}>HOLA, {user?.name?.toUpperCase()}</p>
      
      <div className={styles.scoreCircle}>
        <span className={styles.scoreNumber}>{score}</span>
        <span className={styles.scoreTotal}>/ {questions.length}</span>
      </div>

      <h2 className={styles.message}>{getMessage()}</h2>
      
      <p className={styles.info}>
        Hemos registrado tu participación. Estás concursando por uno de los 210 boletos dobles. 
        ¡Mucha suerte!
      </p>

      <button className={styles.restartBtn} onClick={() => window.location.reload()}>
        VOLVER A INICIO
      </button>
    </div>
  );
}