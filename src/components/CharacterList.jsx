import React from 'react';

const CharacterList = ({ characters, loading, error, searchTerm, favorites, onToggleFavorite, blockedCharacters, onBlockCharacter }) => {
  if (loading) {
    return <p>Cargando personajes...</p>;
  }

  if (error) {
    return <p>Error al cargar los personajes: {error}</p>;
  }

  if (!characters || !characters.results) {
    return <p>No se encontraron personajes.</p>;
  }

  // Primero, filtra los personajes que no están bloqueados
  const availableCharacters = characters.results.filter(
    character => !blockedCharacters.some(blocked => blocked.id === character.id)
  );

  // Luego, aplica el filtro de búsqueda sobre los personajes disponibles
  const filteredCharacters = availableCharacters.filter(character =>
    character.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const isFavorite = (characterId) => favorites.some(fav => fav.id === characterId);

  return (
    <div className="character-grid">
      {filteredCharacters.map(character => (
        <div key={character.id} className="character-card">
          <img src={character.image} alt={character.name} />
          <h3>{character.name}</h3>
          <button onClick={() => onToggleFavorite(character)}>
            {isFavorite(character.id) ? 'Quitar de Favoritos' : 'Añadir a Favoritos'}
          </button>
          <button onClick={() => onBlockCharacter(character)} style={{ marginLeft: '8px' }}>
            Bloquear
          </button>
        </div>
      ))}
    </div>
  );
};

export default CharacterList;