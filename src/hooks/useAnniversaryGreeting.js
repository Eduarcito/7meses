import { useEffect, useState } from 'react';
import { anniversaryGreeting } from '../data/anniversary';

export default function useAnniversaryGreeting() {
  const [greeting, setGreeting] = useState(() => anniversaryGreeting());
  useEffect(() => {
    const update = () => setGreeting(anniversaryGreeting());
    const interval = setInterval(update, 30000);
    document.addEventListener('visibilitychange', update);
    return () => { clearInterval(interval); document.removeEventListener('visibilitychange', update); };
  }, []);
  return greeting;
}
