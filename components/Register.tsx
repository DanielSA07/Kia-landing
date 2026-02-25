"use client";
import { useState } from "react";
import styles from "./Register.module.css";
import TermsModal from "./TermsModal";

export default function Register({ onNext }: { onNext: (data: any) => void }) {
  const [form, setForm] = useState({ 
    invoice: "", name: "", phone: "", email: "",
    termsAccepted: false, privacyAccepted: false, marketingConsent: false 
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [modal, setModal] = useState({ isOpen: false, title: "", content: "" });

  const validateEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const validatePhone = (phone: string) => /^\d{10}$/.test(phone);

  const openModal = (type: 'terms' | 'privacy') => {
    setModal({ 
      isOpen: true, 
      title: type === 'terms' ? "Términos" : "Privacidad",
      content: type === 'terms' ? "Válido un registro por factura." : "Tus datos están protegidos."
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!form.invoice || !form.name || !form.phone || !form.email) {
      setError("Llena todos los campos.");
      return;
    }
    if (!validateEmail(form.email)) {
      setError("Ingresa un correo válido.");
      return;
    }
    if (!validatePhone(form.phone)) {
      setError("El teléfono debe tener 10 dígitos.");
      return;
    }
    if (!form.termsAccepted || !form.privacyAccepted) {
      setError("Acepta los términos y privacidad.");
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch('/api/save-result', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ factura: form.invoice, checkOnly: true })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      onNext(form);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.hero}>
    <div className={styles.titles}>
      <h1 className={styles.title}>Participa, compra y podrás ganar boletos para la Copa Mundial de la FIFA.™</h1>
      <p className={styles.subtitle}>La inspiración nos conecta a todos</p>
    </div>
    <div className={styles.container}>

      <form onSubmit={handleSubmit} className={styles.form}>
        <input type="text" placeholder="Número de factura" className={styles.input} value={form.invoice}
          onChange={(e) => setForm({...form, invoice: e.target.value.toUpperCase()})} />
        
        <input type="text" placeholder="Nombre completo" className={styles.input} value={form.name}
          onChange={(e) => setForm({...form, name: e.target.value})} />
        
        <input 
          type="tel" 
          placeholder="Teléfono (10 dígitos)" 
          className={styles.input} 
          value={form.phone}
          maxLength={10}
          onChange={(e) => {
            const val = e.target.value.replace(/\D/g, ""); // Solo números
            setForm({...form, phone: val});
          }} 
        />
        
        <input 
          type="email" 
          placeholder="Email" 
          className={styles.input} 
          value={form.email}
          onChange={(e) => setForm({...form, email: e.target.value.toLowerCase().trim()})} 
        />

        <div className={styles.checkboxContainer}>
          <label className={styles.checkboxLabel}>
            <input type="checkbox" checked={form.termsAccepted} onChange={(e) => setForm({...form, termsAccepted: e.target.checked})} />
            <span>Acepto <button type="button" className={styles.linkBtn} onClick={() => openModal('terms')}>Términos y Condiciones</button></span>
          </label>
          <label className={styles.checkboxLabel}>
            <input type="checkbox" checked={form.privacyAccepted} onChange={(e) => setForm({...form, privacyAccepted: e.target.checked})} />
            <span>Acepto <button type="button" className={styles.linkBtn} onClick={() => openModal('privacy')}>Aviso de Privacidad</button></span>
          </label>
          <label className={styles.checkboxLabel}>
            <input type="checkbox" checked={form.marketingConsent} onChange={(e) => setForm({...form, marketingConsent: e.target.checked})} />
            <span>Deseo recibir noticias y promociones</span>
          </label>
        </div>

        {error && <p className={styles.error}>{error}</p>}
        
        <button type="submit" className={styles.button} disabled={isLoading}>
          {isLoading ? "Validando..." : "Registrarme"}
        </button>
      </form>

      {modal.isOpen && (
        <TermsModal title={modal.title} onClose={() => setModal({ ...modal, isOpen: false })}>
          <p>{modal.content}</p>
        </TermsModal>
      )}
    </div>
    </div>
  );
}