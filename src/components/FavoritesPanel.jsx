import React from 'react';

const FavoritesPanel = ({ favorites, onRemoveFavorite }) => {
  return (
    <aside className="favorites-panel">
      <h2>Favoritos</h2>
      {favorites.length === 0 ? (
        <p>No has seleccionado ningún personaje favorito.</p>
      ) : (
        <ul>
          {favorites.map(character => (
            <li key={character.id} style={{ display: 'flex', alignItems: 'center', marginBottom: '10px' }}>
              <img
                src={character.image}
                alt={character.name}
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  marginRight: '10px',
                }}
              />
              <span style={{ flexGrow: 1 }}>{character.name}</span>
              <button
                onClick={() => onRemoveFavorite(character)}
                className="remove-favorite-btn"
                aria-label={`Quitar a ${character.name} de favoritos`}
              >
                &times;
              </button>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
};

export default FavoritesPanel;