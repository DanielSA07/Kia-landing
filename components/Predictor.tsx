"use client";
import { useState, useEffect } from "react";
import styles from "./Predictor.module.css";

const PREDICT_TIME = 15;

export default function Predictor({ onFinish }: { onFinish: (res: any) => void }) {
  const [local, setLocal] = useState(0);
  const [visit, setVisit] = useState(0);
  const [timeLeft, setTimeLeft] = useState(PREDICT_TIME);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSend(); // Se envía lo que esté puesto
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSend = () => {
    onFinish({ 
      prediction: `${local}-${visit}`,
      score: 100, 
      totalTime: PREDICT_TIME - timeLeft 
    });
  };

  return (
    <div className={styles.container}>
      <div className={styles.timerMini}>TIEMPO RESTANTE: {timeLeft}s</div>
      <h2 className={styles.title}>MARCADOR FINAL</h2>
      <div className={styles.matchBoard}>
        <div className={styles.team}>
          <span>MEX</span>
          <input type="number" value={local} onChange={e => setLocal(parseInt(e.target.value) || 0)} />
        </div>
        <div className={styles.vs}>VS</div>
        <div className={styles.team}>
          <input type="number" value={visit} onChange={e => setVisit(parseInt(e.target.value) || 0)} />
          <span>KOR</span>
        </div>
      </div>
      <button onClick={handleSend} className={styles.btn}>CONFIRMAR PREDICCIÓN</button>
    </div>
  );
}