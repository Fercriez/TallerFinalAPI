import React from 'react';

const BlockedPanel = ({ blockedCharacters, onUnblockCharacter }) => {
  return (
    <aside className="blocked-panel">
      <h2>Bloqueados</h2>
      {blockedCharacters.length === 0 ? (
        <p>No has bloqueado a ningún personaje.</p>
      ) : (
        <ul>
          {blockedCharacters.map(character => (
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
                onClick={() => onUnblockCharacter(character)}
                className="unblock-btn"
              >
                Desbloquear
              </button>
            </li>
          ))}
        </ul>
      )}
    </aside>
  );
};

export default BlockedPanel;