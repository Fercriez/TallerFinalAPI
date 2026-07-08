import React, { useState } from 'react';
import CharacterList from './components/CharacterList';
import FavoritesPanel from './components/FavoritesPanel';
import useLocalStorage from './hooks/useLocalStorage';
import Stats from './components/Stats';
import BlockedPanel from './components/BlockedPanel';
import useFetch from './hooks/useFetch';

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

function MainContent({ characters, loading, error, searchTerm, favorites, onToggleFavorite, blockedCharacters, onBlockCharacter }) {
  return (
    <main className="main-content">
      <section>
        <h2>Bienvenido al proyecto</h2>
        <p>Esta es la base inicial para desarrollar la interfaz de tu aplicación.</p>

        <CharacterList characters={characters} loading={loading} error={error} searchTerm={searchTerm} favorites={favorites} onToggleFavorite={onToggleFavorite} blockedCharacters={blockedCharacters} onBlockCharacter={onBlockCharacter} />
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
  const [favorites, setFavorites] = useLocalStorage('favorites', []);
  const [blockedCharacters, setBlockedCharacters] = useLocalStorage('blocked', []);
  const { data: characters, loading, error } = useFetch('https://rickandmortyapi.com/api/character');

  const handleToggleFavorite = (character) => {
    setFavorites(prevFavorites => {
      // Comprueba si el personaje ya está en favoritos
      const isFavorite = prevFavorites.some(fav => fav.id === character.id);
      if (isFavorite) {
        // Si ya es favorito, lo quitamos de la lista
        return prevFavorites.filter(fav => fav.id !== character.id);
      } else {
        // Si no es favorito, lo agregamos a la lista
        return [...prevFavorites, character];
      }
    });
  };

  const handleRemoveFavorite = (characterToRemove) => {
    setFavorites(prevFavorites => 
      prevFavorites.filter(fav => fav.id !== characterToRemove.id)
    );
  };

  const handleBlockCharacter = (characterToBlock) => {
    // Añade el personaje completo a la lista de bloqueados, evitando duplicados
    setBlockedCharacters(prevBlocked => {
      if (!prevBlocked.some(c => c.id === characterToBlock.id)) {
        return [...prevBlocked, characterToBlock];
      }
      return prevBlocked;
    });

    // Regla de negocio: si el personaje bloqueado es un favorito, se elimina de la lista de favoritos
    setFavorites(prevFavorites =>
      prevFavorites.filter(fav => fav.id !== characterToBlock.id)
    );
  };

  const handleUnblockCharacter = (characterToUnblock) => {
    setBlockedCharacters(prevBlocked => prevBlocked.filter(c => c.id !== characterToUnblock.id));
  };

  return (
    <div className="app">
      <Header searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      <Stats total={characters?.info?.count} favoritesCount={favorites.length} blockedCount={blockedCharacters.length} />
      <div className="app-body">
        <MainContent characters={characters} loading={loading} error={error} searchTerm={searchTerm} favorites={favorites} onToggleFavorite={handleToggleFavorite} blockedCharacters={blockedCharacters} onBlockCharacter={handleBlockCharacter} />
        <FavoritesPanel favorites={favorites} onRemoveFavorite={handleRemoveFavorite} />
        <BlockedPanel blockedCharacters={blockedCharacters} onUnblockCharacter={handleUnblockCharacter} />
      </div>
      <Footer />
    </div>
  );
}

export default App;
