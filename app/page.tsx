"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Register from "@/components/Register";
import Quiz from "@/components/Quiz";
import Result from "@/components/Result";
import TermsModal from "@/components/TermsModal";
import styles from "./page.module.css";

export default function Home() {
  const [step, setStep] = useState<"register" | "quiz" | "loading" | "result">("register");
  const [user, setUser] = useState<any>(null);
  const [answers, setAnswers] = useState<string[]>([]);
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isMuted, setIsMuted] = useState(false);
  
  const ambientAudio = useRef<HTMLAudioElement | null>(null);

  // --- LÓGICA DE AUDIO ---
  useEffect(() => {
    ambientAudio.current = new Audio("/sounds/stadium-ambient.mp3");
    ambientAudio.current.loop = true;
    ambientAudio.current.volume = 0.1;

    return () => {
      ambientAudio.current?.pause();
    };
  }, []);

  const playSfx = (file: string) => {
    if (isMuted) return;
    const audio = new Audio(`/sounds/${file}`);
    audio.volume = 0.2;
    audio.play();
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
    if (!isMuted) {
      ambientAudio.current?.pause();
    } else {
      ambientAudio.current?.play();
    }
  };

  // --- LÓGICA DE MOVIMIENTO (MOUSE & GIROSCOPIO) ---
  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      if (window.innerWidth > 768) {
        setOffset({
          x: (e.clientX / window.innerWidth - 0.5) * 30,
          y: (e.clientY / window.innerHeight - 0.5) * 30,
        });
      }
    };

    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma && e.beta) {
        setOffset({ x: e.gamma / 2, y: (e.beta - 45) / 2 });
      }
    };

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("deviceorientation", handleOrientation);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("deviceorientation", handleOrientation);
    };
  }, []);

  // --- NAVEGACIÓN ---
  const handleNextFromRegister = (data: any) => {
    playSfx("click.mp3");
    ambientAudio.current?.play().catch(() => {}); // Inicia ambiente tras primer click
    setUser(data);
    setStep("quiz");
  };

  const handleFinishQuiz = (quizAnswers: string[]) => {
    setAnswers(quizAnswers);
    setStep("loading");
    setTimeout(() => {
      playSfx("whistle.mp3");
      setStep("result");
    }, 2500);
  };

  return (
    <main className={styles.main}>
      <div className={styles.stadiumBg} />
      <div className={styles.overlay} />
      
      <button className={styles.muteBtn} onClick={toggleMute}>
        {isMuted ? "🔇" : "🔊"}
      </button>

      <header className={styles.header}>
        <div className={styles.logo}>KIA</div>
      </header>

      <section className={styles.content}>
        <AnimatePresence mode="wait">
          {step === "register" && (
            <motion.div key="reg" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>
              <Register onNext={handleNextFromRegister} />
            </motion.div>
          )}

          {step === "quiz" && (
            <motion.div key="quiz" initial={{opacity:0, x:30}} animate={{opacity:1, x:0}} exit={{opacity:0, x:-30}}>
              <Quiz onFinish={handleFinishQuiz} onSelect={() => playSfx("click.mp3")} />
            </motion.div>
          )}

          {step === "loading" && (
            <motion.div key="load" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className={styles.varBox}>
              <div className={styles.loader} />
              <h2 className={styles.varText}>CONSULTANDO AL VAR...</h2>
            </motion.div>
          )}

          {step === "result" && (
            <motion.div key="res" initial={{opacity:0, scale:0.9}} animate={{opacity:1, scale:1}}>
              <Result user={user} answers={answers} />
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      <img 
        src="/auto.webp" 
        className={styles.car} 
        style={{ transform: `translate(${offset.x * -1}px, ${offset.y * -1}px)` }}
      />
      <img 
        src="/ball.png" 
        className={styles.ball} 
        style={{ transform: `translate(${offset.x * 1.5}px, ${offset.y * 1.5}px)` }}
      />

      <footer className={styles.footer}>
        <button onClick={() => setShowTermsModal(true)} className={styles.footerLink}>Términos y Condiciones</button>
      </footer>

      {showTermsModal && <TermsModal onClose={() => setShowTermsModal(false)} />}
    </main>
  );
}