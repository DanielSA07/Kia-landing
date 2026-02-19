"use client";
import { useState } from "react";
import styles from "./Quiz.module.css";

export const questions = [
  { q: "¿Qué selección ha ganado más Mundiales?", opts: ["Alemania", "Brasil", "Italia", "Francia"], a: "Brasil" },
  { q: "¿En qué país fue el primer Mundial (1930)?", opts: ["México", "Uruguay", "España", "Brasil"], a: "Uruguay" },
  { q: "¿Máximo goleador en Mundiales?", opts: ["Pelé", "Klose", "Ronaldo", "Messi"], a: "Klose" },
  { q: "¿Ganador de Sudáfrica 2010?", opts: ["Holanda", "España", "Alemania", "Argentina"], a: "España" },
  { q: "¿Primer Mundial con VAR?", opts: ["Brasil 2014", "Rusia 2018", "Qatar 2022", "Sudáfrica 2010"], a: "Rusia 2018" }
];

export default function Quiz({ onFinish, onSelect }: { onFinish: (ans: string[]) => void, onSelect: () => void }) {
  const [idx, setIdx] = useState(0);
  const [userAns, setUserAns] = useState<string[]>([]);
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (opt: string) => {
    onSelect(); // Dispara sonido
    setSelected(opt);
    setTimeout(() => {
      const nextAns = [...userAns, opt];
      if (idx < questions.length - 1) {
        setUserAns(nextAns);
        setIdx(idx + 1);
        setSelected(null);
      } else {
        onFinish(nextAns);
      }
    }, 400);
  };

  return (
    <div className={styles.card}>
      <div className={styles.progressBar} style={{width: `${((idx+1)/questions.length)*100}%`}} />
      <span className={styles.counter}>PREGUNTA {idx+1} / {questions.length}</span>
      <h2 className={styles.question}>{questions[idx].q}</h2>
      <div className={styles.options}>
        {questions[idx].opts.map(opt => (
          <button 
            key={opt}
            className={`${styles.btn} ${selected === opt ? styles.active : ""}`}
            onClick={() => handleSelect(opt)}
            disabled={selected !== null}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}