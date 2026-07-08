import { useState, useEffect } from 'react';

// Función auxiliar para obtener el valor inicial desde localStorage o usar el valor por defecto.
function getStorageValue(key, defaultValue) {
  // Se asegura de que el código se ejecute solo en el navegador (cliente).
  if (typeof window !== "undefined") {
    const saved = localStorage.getItem(key);
    const initial = saved !== null ? JSON.parse(saved) : defaultValue;
    return initial;
  }
  return defaultValue;
}

export const useLocalStorage = (key, defaultValue) => {
  const [value, setValue] = useState(() => {
    return getStorageValue(key, defaultValue);
  });

  useEffect(() => {
    // Guardar en localStorage cada vez que el valor cambie
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
};

export default useLocalStorage;