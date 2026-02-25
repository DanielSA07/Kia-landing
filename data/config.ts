// data/config.ts
export const getActivePhase = () => {
  const now = new Date();
  const month = now.getMonth() + 1; // Enero es 0
  const year = now.getFullYear();

  // --- HACK PARA PRUEBAS ---
  // Cambia "null" por "MEMORY" o "PREDICTOR" para forzar la vista
  const testPhase = "MEMORY"; 
  if (testPhase) return testPhase;
  // -------------------------

  if (year === 2026) {
    if (month === 4) return "QUIZ";      // Abril
    if (month === 5) return "MEMORY";    // Mayo
    if (month === 6) return "PREDICTOR"; // Junio
  }
  
  return "MEMORY"; // Fase por defecto
};