import useFetch from '../hooks/useFetch';

function CharacterList({ searchTerm }) {
  const { data, loading, error } = useFetch('https://rickandmortyapi.com/api/character');
  const characters = (data?.results || []).filter((character) =>
    character.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="status-box loading" role="status">
        Cargando personajes...
      </div>
    );
  }

  if (error) {
    return <div className="status-box error">{error}</div>;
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
