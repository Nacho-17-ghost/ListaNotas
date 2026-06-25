import React from 'react';

export const Nota = ({ id, titulo, descripcion, importante, alEliminar }) => {
  return (
    <div className={`post-it ${importante ? 'important' : ''}`}>
      <button className="btn-close" onClick={() => alEliminar(id)} aria-label="Eliminar nota">
        X
      </button>
      
      {titulo && <h3>{titulo}</h3>}

      <p>{descripcion}</p>
    </div>
  );
};