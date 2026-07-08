import { useEffect, useState } from 'react';

function CharacterList() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCharacters = async () => {
      try {
        const response = await fetch('https://rickandmortyapi.com/api/character');

        if (!response.ok) {
          throw new Error('No se pudieron cargar los personajes');
        }

        const data = await response.json();
        setCharacters(data.results || []);
      } catch (err) {
        setError(err.message || 'Ocurrió un error inesperado');
      } finally {
        setLoading(false);
      }
    };

    fetchCharacters();
  }, []);

  if (loading) {
    return <p>Cargando personajes...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <section className="characters-section">
      <h2>Personajes de Rick and Morty</h2>
      <div className="character-grid">
        {characters.map((character) => (
          <article className="character-card" key={character.id}>
            <img src={character.image} alt={character.name} />
            <h3>{character.name}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}

export default CharacterList;
