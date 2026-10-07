import { useEffect } from 'react';
export default function Intro({ onFinish }) {
  useEffect(() => {
    const timer = setTimeout(onFinish, matchMedia('(prefers-reduced-motion: reduce)').matches ? 150 : 1800);
    return () => clearTimeout(timer);
  }, [onFinish]);
  return <div className="intro-screen"><span className="intro-wordmark">LOVEFLIX</span><p>Una historia para volver a vivir.</p>
    <button className="button secondary skip-intro" onClick={onFinish}>Saltar intro</button></div>;
}
