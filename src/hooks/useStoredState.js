import { useState } from 'react';
export default function useStoredState(key, fallback, validate = () => true) {
  const [value, setValue] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      return saved !== null && validate(saved) ? saved : fallback;
    } catch { return fallback; }
  });
  const [storageError, setStorageError] = useState(false);
  function update(next) {
    const result = typeof next === 'function' ? next(value) : next;
    setValue(result);
    try {
      localStorage.setItem(key, JSON.stringify(result));
      setStorageError(false);
    } catch { setStorageError(true); }
  }
  return [value, update, storageError];
}
