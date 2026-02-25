"use client";
import { useState, useEffect, useRef } from "react";
import styles from "./Quiz.module.css";
import { QUESTION_BANK } from "../data/Questions";

const TIME_PER_QUESTION = 5;

export default function Quiz({ onFinish, onSelect }: any) {
  const [currentQuestions, setCurrentQuestions] = useState<any[]>([]);
  const [idx, setIdx] = useState(0);
  const [userAns, setUserAns] = useState<string[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState(TIME_PER_QUESTION);
  const startTime = useRef(Date.now());

  useEffect(() => {
    const shuffle = (array: any[]) => [...array].sort(() => Math.random() - 0.5);
    const selectedBatch = [
      ...shuffle(QUESTION_BANK.easy).slice(0, 2),
      ...shuffle(QUESTION_BANK.medium).slice(0, 2),
      ...shuffle(QUESTION_BANK.hard).slice(0, 1)
    ];
    setCurrentQuestions(selectedBatch);
  }, []);

  useEffect(() => {
    if (selected || currentQuestions.length === 0) return;
    if (timeLeft === 0) {
      handleSelect("SIN RESPUESTA");
      return;
    }
    const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, selected, currentQuestions]);

  const handleSelect = (opt: string) => {
    if (selected) return;
    onSelect();
    setSelected(opt);

    setTimeout(() => {
      const nextAns = [...userAns, opt];
      if (idx < currentQuestions.length - 1) {
        setUserAns(nextAns);
        setIdx(idx + 1);
        setSelected(null);
        setTimeLeft(TIME_PER_QUESTION);
      } else {
        const totalTimeSeconds = Math.floor((Date.now() - startTime.current) / 1000);
        const score = nextAns.reduce((acc, ans, i) => (ans === currentQuestions[i].a ? acc + 1 : acc), 0);
        onFinish({ answers: nextAns, score, totalTime: totalTimeSeconds });
      }
    }, 500);
  };

  if (currentQuestions.length === 0) return null;

  return (
    <div className={styles.card}>
      <div className={styles.progressContainer}>
        <div className={styles.progressBar} style={{width: `${((idx + 1) / 5) * 100}%`}} />
      </div>
      <div className={styles.timerContainer}>
        <div className={styles.timerBar} style={{ 
          width: `${(timeLeft / TIME_PER_QUESTION) * 100}%`, 
          backgroundColor: timeLeft <= 2 ? "#ff4d4d" : "#050505" 
        }} />
      </div>
      <span className={styles.counter}>Pregunta {idx + 1} / 5</span>
      <h2 className={styles.question}>{currentQuestions[idx].q}</h2>
      <div className={styles.options}>
        {currentQuestions[idx].opts.map((opt: string) => (
          <button key={opt} className={`${styles.btn} ${selected === opt ? styles.active : ""}`} 
            onClick={() => handleSelect(opt)} disabled={selected !== null}>
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}