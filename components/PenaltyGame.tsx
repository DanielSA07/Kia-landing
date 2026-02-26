"use client";
import { useState, useEffect } from "react";
import styles from "./PenaltyGame.module.css";

const GAME_TIME = 30;
const TOTAL_SHOTS = 5;

export default function PenaltyGame({ onFinish }: { onFinish: (res: any) => void }) {
  const [score, setScore] = useState(0);
  const [shots, setShots] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_TIME);
  const [message, setMessage] = useState("¡ELIGE TU LADO!");
  const [isAnimating, setIsAnimating] = useState(false);
  const [keeperPos, setKeeperPos] = useState("center"); // center, left, right
  const [ballPos, setBallPos] = useState(""); // empty, left, center, right

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          finishGame(score, shots);
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [score, shots]);

  const handleShot = (zone: "left" | "center" | "right") => {
    if (isAnimating || shots >= TOTAL_SHOTS) return;

    setIsAnimating(true);
    setBallPos(zone);

    // Lógica del Portero: 33% de probabilidad para cada lado
    const options: ("left" | "center" | "right")[] = ["left", "center", "right"];
    const keeperChoice = options[Math.floor(Math.random() * 3)];
    
    // El portero se mueve
    setKeeperPos(keeperChoice);

    const isGoal = zone !== keeperChoice;

    setTimeout(() => {
      if (isGoal) {
        setScore((s) => s + 1);
        setMessage("¡GOOOOL!");
      } else {
        setMessage("¡ATAJADA!");
      }
      setShots((s) => s + 1);
    }, 600);

    // Reiniciar para el siguiente tiro
    setTimeout(() => {
      if (shots + 1 >= TOTAL_SHOTS) {
        finishGame(isGoal ? score + 1 : score, TOTAL_SHOTS);
      } else {
        setIsAnimating(false);
        setKeeperPos("center");
        setBallPos("");
        setMessage("SIGUIENTE TIRO...");
      }
    }, 2000);
  };

  const finishGame = (finalScore: number, finalShots: number) => {
    onFinish({ 
      score: finalScore, 
      totalTime: GAME_TIME - timeLeft,
      gameType: "PENALTIES",
      extraData: `Anotaste ${finalScore} de ${finalShots} penales`
    });
  };

  return (
    <div className={styles.container}>
      <div className={styles.headerGame}>
        <div className={styles.timer}>TIEMPO: {timeLeft}s</div>
        <div className={styles.shotsIndicator}>
          {Array.from({ length: TOTAL_SHOTS }).map((_, i) => (
            <span key={i} className={i < shots ? styles.shotDone : styles.shotPending}>●</span>
          ))}
        </div>
      </div>
      
      <div className={styles.goalFrame}>
        {/* PORTERO (Imagen o Icono) */}
        <div className={`${styles.keeper} ${styles[keeperPos]}`}>
          {keeperPos === "center" ? "🧤🧍🧤" : "🧤🏃"}
        </div>

        {/* BALÓN ANIMADO */}
        <div className={`${styles.ball} ${ballPos ? styles[`shoot_${ballPos}`] : ""}`}>
          ⚽
        </div>

        {/* ZONAS DE CLICK */}
        <div className={styles.targetZones}>
          <button disabled={isAnimating} onClick={() => handleShot("left")} className={styles.zone} />
          <button disabled={isAnimating} onClick={() => handleShot("center")} className={styles.zone} />
          <button disabled={isAnimating} onClick={() => handleShot("right")} className={styles.zone} />
        </div>
      </div>

      <div className={styles.info}>
        <h3 className={styles.msg}>{message}</h3>
        <p className={styles.scoreText}>GOLES: {score}</p>
      </div>
    </div>
  );
}