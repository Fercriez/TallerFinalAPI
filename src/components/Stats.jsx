import React from 'react';

const Stats = ({ total, favoritesCount, blockedCount }) => {
  return (
    <section className="stats-container">
      <div className="stat-item">
        <span className="stat-label">Personajes Totales:</span>
        <span className="stat-value">{total || 0}</span>
      </div>
      <div className="stat-item">
        <span className="stat-label">Favoritos:</span>
        <span className="stat-value">{favoritesCount || 0}</span>
      </div>
      <div className="stat-item">
        <span className="stat-label">Bloqueados:</span>
        <span className="stat-value">{blockedCount || 0}</span>
      </div>
    </section>
  );
};

export default Stats;