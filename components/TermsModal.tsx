"use client";

import styles from "./TermsModal.module.css";

export default function TermsModal({ onClose }: { onClose: () => void }) {
  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h2 className={styles.title}>Términos y Condiciones</h2>
        <div className={styles.body}>
          <p><strong>1. Participación:</strong> Promoción válida para mayores de 18 años...</p>
          <p><strong>2. Premios:</strong> Los 210 boletos dobles se entregarán según...</p>
          <p><strong>3. Privacidad:</strong> Sus datos serán tratados bajo la normativa de KIA...</p>
          <p>Aquí puedes extender todo el texto legal necesario para la campaña del mundial.</p>
        </div>
        <button className={styles.closeBtn} onClick={onClose}>Entendido</button>
      </div>
    </div>
  );
}