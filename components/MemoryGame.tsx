"use client";
import { useState, useEffect } from "react";
import styles from "./MemoryGame.module.css";

const CARDS_BASE = ["⚽", "🏆", "🏟️", "👟", "🧤", "🚩", " whistle ", "🥇"];
const TIME_LIMIT = 45;

export default function MemoryGame({ onFinish }: { onFinish: (res: any) => void }) {
  const [cards, setCards] = useState<string[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [solved, setSolved] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT);
  const [isGameOver, setIsGameOver] = useState(false); // Flag para evitar múltiples llamadas

  // Inicialización de cartas
  useEffect(() => {
    const shuffled = [...CARDS_BASE, ...CARDS_BASE].sort(() => Math.random() - 0.5);
    setCards(shuffled);
  }, []);

  // Timer separado de la lógica de finalización
  useEffect(() => {
    if (isGameOver) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isGameOver]);

  // Detector de finalización (Victoria o Tiempo Agotado)
  useEffect(() => {
    if (isGameOver) return;

    // CASO 1: VICTORIA (Todas las cartas resueltas)
    if (solved.length === cards.length && cards.length > 0) {
      setIsGameOver(true);
      setTimeout(() => {
        onFinish({ score: moves, totalTime: TIME_LIMIT - timeLeft, success: true });
      }, 100);
    }

    // CASO 2: DERROTA (Se acabó el tiempo)
    if (timeLeft === 0) {
      setIsGameOver(true);
      setTimeout(() => {
        onFinish({ score: 0, totalTime: TIME_LIMIT, timeout: true });
      }, 100);
    }
  }, [solved, cards, timeLeft, moves, onFinish, isGameOver]);

  const handleClick = (idx: number) => {
    if (flipped.length === 2 || flipped.includes(idx) || solved.includes(idx) || isGameOver) return;
    
    const newFlipped = [...flipped, idx];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(m => m + 1);
      if (cards[newFlipped[0]] === cards[newFlipped[1]]) {
        setSolved(prev => [...prev, ...newFlipped]);
        setFlipped([]);
      } else {
        setTimeout(() => setFlipped([]), 800);
      }
    }
  };

  return (
    <div className={styles.memoryWrapper}>
      <div className={styles.stats}>Tiempo: {timeLeft}s | Movimientos: {moves}</div>
      <div className={styles.timerBarContainer}>
        <div className={styles.timerBar} style={{ width: `${(timeLeft / TIME_LIMIT) * 100}%` }} />
      </div>
      <div className={styles.grid}>
        {cards.map((card, i) => (
          <div 
            key={i} 
            className={`${styles.card} ${flipped.includes(i) || solved.includes(i) ? styles.active : ""}`} 
            onClick={() => handleClick(i)}
          >
            <div className={styles.front}>
              <img src="/Logo.svg" alt="Kia" />
            </div>
            <div className={styles.back}>{card}</div>
          </div>
        ))}
      </div>
    </div>
  );
}