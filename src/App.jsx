import React from 'react';
import CharacterList from './components/CharacterList';

function Header() {
  return (
    <header className="app-header">
      <h1>Taller Final API</h1>
      <p>Una aplicación en React con Vite para el proyecto final.</p>
    </header>
  );
}

function MainContent() {
  return (
    <main className="main-content">
      <section>
        <h2>Bienvenido al proyecto</h2>
        <p>Esta es la base inicial para desarrollar la interfaz de tu aplicación.</p>
        <CharacterList />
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
  return (
    <div className="app">
      <Header />
      <MainContent />
      <Footer />
    </div>
  );
}

export default App;
