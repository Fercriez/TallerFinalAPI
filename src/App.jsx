import React, { useState } from 'react';
import CharacterList from './components/CharacterList';

function Header({ searchTerm, onSearchChange }) {
  return (
    <header className="app-header">
      <h1>Taller Final API</h1>
      <p>Una aplicación en React con Vite para el proyecto final.</p>
      <div className="search-box">
        <input
          type="text"
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Buscar personaje por nombre"
          aria-label="Buscar personaje"
        />
      </div>
    </header>
  );
}

function MainContent({ searchTerm }) {
  return (
    <main className="main-content">
      <section>
        <h2>Bienvenido al proyecto</h2>
        <p>Esta es la base inicial para desarrollar la interfaz de tu aplicación.</p>

        <CharacterList searchTerm={searchTerm} />
      </section>
    </main>
  );
}

function Footer() {
  const integrantes = ['Fernando Olivares Pineda'];

  return (
    <footer className="app-footer">
      <h3>Integrantes del equipo</h3>
      <ul>
        {integrantes.map((integrante) => (
          <li key={integrante}>{integrante}</li>
        ))}
      </ul>
    </footer>
  );
}

function App() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="app">
      <Header searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      <MainContent searchTerm={searchTerm} />
      <Footer />
    </div>
  );
}

export default App;
