"use client";
import { useState } from "react";
import styles from "./Register.module.css";

interface RegisterProps {
  onNext?: (data: { folio: string; name: string; email: string; }) => void;
}

export default function Register({ onNext }: RegisterProps) {
  const [form, setForm] = useState({ folio: "", name: "", email: "" });
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.folio || !form.name || !form.email) {
      setError("Todos los campos son obligatorios");
      return;
    }
    if (onNext) onNext(form);
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>¡VIAJA AL MUNDIAL CON KIA!</h1>
      <p className={styles.subtitle}>¡Gana uno de los 210 boletos dobles para el Mundial de Fútbol!</p>

      <form onSubmit={handleSubmit} className={styles.form}>
        <input
          type="text"
          placeholder="Ingresa tu Código"
          className={styles.input}
          onChange={(e) => setForm({...form, folio: e.target.value})}
        />
        <input
          type="text"
          placeholder="Nombre Completo"
          className={styles.input}
          onChange={(e) => setForm({...form, name: e.target.value})}
        />
        <input
          type="email"
          placeholder="Correo Electrónico"
          className={styles.input}
          onChange={(e) => setForm({...form, email: e.target.value})}
        />
        {error && <p className={styles.error}>{error}</p>}
        <button type="submit" className={styles.button}>COMENZAR</button>
      </form>
    </div>
  );
}