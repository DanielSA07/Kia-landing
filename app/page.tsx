"use client";
import { useState, useEffect, useRef } from "react";
import styles from "./page.module.css";
import Register from "../components/Register";
import Quiz from "../components/Quiz";
import MemoryGame from "../components/MemoryGame";
import Predictor from "../components/PenaltyGame";
import Result from "../components/Result";
import QuizInstructions from "../components/QuizInstructions"; // <--- IMPORTACIÓN
import { getActivePhase } from "../data/config";

export default function Page() {
  const [step, setStep] = useState<"register" | "instructions" | "game" | "result">("register");
  const [user, setUser] = useState<any>(null);
  const [gameResult, setGameResult] = useState<any>(null);
  const [activePhase, setActivePhase] = useState<string>("QUIZ");
  const [isMuted, setIsMuted] = useState(false);
  const [showVar, setShowVar] = useState(false);

  const carRef = useRef<HTMLImageElement>(null);
  const ballRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setActivePhase(getActivePhase());
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const moveX = (clientX - window.innerWidth / 2) / 50;
      const moveY = (clientY - window.innerHeight / 2) / 50;
      if (carRef.current) carRef.current.style.transform = `translate(${moveX}px, ${moveY}px)`;
      if (ballRef.current) ballRef.current.style.transform = `translate(${moveX * -1.5}px, ${moveY * -1.5}px)`;
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const handleRegisterNext = (userData: any) => {
    setUser(userData);
    setStep("instructions");
  };

  const handleStartGame = () => {
    setStep("game");
  };

  const handleGameFinish = (result: any) => {
    setStep("result");
    setShowVar(true);
    setTimeout(() => {
      setGameResult(result);
      setShowVar(false);
    }, 2500);
  };

  return (
    <main className={styles.main}>
      <div className={styles.stadiumBg} />
      <div className={styles.overlay} />

      <header className={styles.header}>
        <div className={styles.headerContainer}>
            <img className={styles.logo} src="/Logo.svg" alt="Kia" />
          <button className={styles.muteBtnHeader} onClick={() => setIsMuted(!isMuted)}>
            {isMuted ? "🔇" : "🔊"}
          </button>
        </div>
      </header>

      <div className={styles.content}>
        {/* PASO 1: REGISTRO */}
        {step === "register" && <Register onNext={handleRegisterNext} />}

        {/* PASO 2: TU NUEVO COMPONENTE DE INSTRUCCIONES */}
        {step === "instructions" && (
          <QuizInstructions onStart={handleStartGame} />
        )}

        {/* PASO 3: JUEGO */}
        {step === "game" && (
          <div style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
            {activePhase === "QUIZ" && <Quiz onFinish={handleGameFinish} onSelect={() => {}} />}
            {activePhase === "MEMORY" && <MemoryGame onFinish={handleGameFinish} />}
            {activePhase === "PREDICTOR" && <Predictor onFinish={handleGameFinish} />}
          </div>
        )}

        {/* PASO 4: VAR / RESULTADO */}
        {step === "result" && (
          <div className={styles.varBox}>
            {showVar ? (
              <>
                <div className={styles.loader}></div>
                <div className={styles.varText}>Estamos revisando tu jugada en el VAR...</div>
              </>
            ) : (
              gameResult && (
                <Result 
                  user={user} 
                  score={gameResult.score} 
                  totalTime={gameResult.totalTime}
                  extraData={gameResult.prediction || null}
                />
              )
            )}
          </div>
        )}
      </div>

      <img ref={carRef} src="/auto.PNG" alt="Car" className={styles.car} />
      <img ref={ballRef} src="/aficion.PNG" alt="Ball" className={styles.ball} />

      <footer className={styles.footer}>
        <button className={styles.footerLink}>Legales y Privacidad</button>
      </footer>
    </main>
  );
}