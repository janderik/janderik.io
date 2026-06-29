import { useEffect, useRef } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const cb: IntersectionObserverCallback = (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) e.target.classList.add('revealed');
      }
    };
    const obs = new IntersectionObserver(cb, { threshold: 0.1 });
    const children = el.querySelectorAll('.reveal');
    children.forEach((c) => obs.observe(c));
    return () => obs.disconnect();
  }, []);
  return ref;
}

export default function App() {
  const revealRef = useReveal();

  return (
    <div className="app">
      <Header />
      <main ref={revealRef}>
        <div className="reveal"><Hero /></div>
        <div className="reveal"><About /></div>
        <div className="reveal"><Skills /></div>
        <div className="reveal"><Projects /></div>
        <div className="reveal"><Certifications /></div>
        <div className="reveal"><Contact /></div>
      </main>
      <Footer />
    </div>
  );
}
