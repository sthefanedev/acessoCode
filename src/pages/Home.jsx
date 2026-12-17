import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

const terminalText = `const curso = await buscar({
  html: true,
  gratuito: true
});

// status: inscrições abertas`;

function Home() {
  const [typedText, setTypedText] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    let position = 0;
    let timeout;

    function typeCode() {
      if (position < terminalText.length) {
        position += 1;
        setTypedText(terminalText.slice(0, position));
        timeout = setTimeout(typeCode, 38);
      } else {
        timeout = setTimeout(() => {
          position = 0;
          setTypedText('');
          timeout = setTimeout(typeCode, 500);
        }, 2200);
      }
    }

    timeout = setTimeout(typeCode, 700);

    return () => clearTimeout(timeout);
  }, []);

  function handleSearch(event) {
    event.preventDefault();

    const query = event.currentTarget
      .querySelector('input')
      .value.trim();

    navigate(query ? `/?q=${encodeURIComponent(query)}#cursos` : '/#cursos');

    setTimeout(() => {
      document.getElementById('cursos')?.scrollIntoView({
        behavior: 'smooth'
      });
    }, 100);
  }

  return (
    <section className="home-hero">
      <div className="home-container">
        <div className="home-content">
          <span className="home-eyebrow">
            APRENDER MUDA O JOGO
          </span>

          <h1>
            Seu futuro
            <br />
            não tem limite.
          </h1>

          <p>
            Cursos gratuitos de tecnologia, com fontes
            oficiais e oportunidades para você desenvolver
            novas habilidades.
          </p>

          <form className="home-search" onSubmit={handleSearch}>
            <input
              type="search"
              placeholder="O que você quer aprender hoje?"
              aria-label="Buscar cursos"
            />

            <button type="submit">Buscar</button>
          </form>
        </div>

        <div className="home-terminal">
          <div className="terminal-header">
            <span className="terminal-dot red"></span>
            <span className="terminal-dot yellow"></span>
            <span className="terminal-dot green"></span>

            <span className="terminal-title">
              acesso-code.js
            </span>
          </div>

          <div className="terminal-body">
            <pre className="terminal-code">{typedText}<span className="terminal-cursor"></span></pre>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;

