"use client";
import { useEffect } from "react";
import styles from "./Result.module.css";

interface ResultProps {
  user: any;
  score: number;
  totalTime: number;
  extraData?: string | null;
}

export default function Result({ user, score, totalTime, extraData }: ResultProps) {
  
  useEffect(() => {
    const saveData = async () => {
      try {
        await fetch("/api/save-results", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...user,
            score,
            totalTime,
            extraData,
            timestamp: new Date().toISOString(),
          }),
        });
      } catch (err) {
        console.error("Error al guardar resultados:", err);
      }
    };
    saveData();
  }, [user, score, totalTime, extraData]);

  // LÓGICA CORREGIDA: 
  // 1. Si hay extraData, es Predictor.
  // 2. Si el tiempo es mayor a 0 y no hay extraData, evaluamos por el score.
  // 3. Nota: En el Memorama mandamos el número de movimientos.
  
  const isPredictor = !!extraData;
  // Si el score es mayor a 5, definitivamente es Memorama (porque el Quiz solo tiene 5 preguntas)
  // Añadimos una validación extra por si acaso.
  const isMemory = score > 5 && !extraData;
  const isQuiz = score <= 5 && !extraData;

  return (
    <div className={styles.resultCard}>
      <h2 className={styles.thanks}>¡Gracias por participar!</h2>
      <p className={styles.userName}>{user.name.toUpperCase()}</p>
      
      <div className={styles.statsContainer}>
        {/* CASO PREDICTOR */}
        {isPredictor && (
          <div className={styles.statBox}>
            <span className={styles.statLabel}>Tu predicción</span>
            <span className={styles.statValue}>{extraData}</span>
          </div>
        )}

        {/* CASO MEMORY */}
        {isMemory && (
          <div className={styles.statBox}>
            <span className={styles.statLabel}>Movimientos</span>
            <span className={styles.statValue}>{score}</span>
          </div>
        )}

        {/* CASO QUIZ */}
        {isQuiz && (
          <div className={styles.statBox}>
            <span className={styles.statLabel}>Aciertos</span>
            <span className={styles.statValue}>{score} / 5</span>
          </div>
        )}

        {/* El tiempo se muestra para Quiz y Memory */}
        {!isPredictor && (
          <div className={styles.statBox}>
            <span className={styles.statLabel}>Tiempo</span>
            <span className={styles.statValue}>{totalTime}s</span>
          </div>
        )}
      </div>

      <div className={styles.divider} />

      <p className={styles.instructions}>
        Hemos registrado tus datos correctamente. Si resultas ganador de la dinámica de 
        <strong> Kia</strong>, te contactaremos al número:<br/>
        <span className={styles.contactData}>{user.phone}</span>
        <br/>ó al correo: <br />
        <span className={styles.contactData}>{user.email}</span>
      </p>

      <button 
        className={styles.btnRestart} 
        onClick={() => window.location.reload()}
      >
        SALIR
      </button>
    </div>
  );
}