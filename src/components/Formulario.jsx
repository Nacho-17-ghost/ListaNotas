import React, { useState } from 'react';

export const Formulario = ({ alAgregarNota }) => {
  const [titulo, setTitulo] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [importante, setImportante] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!descripcion.trim()) {
      setError('La descripción es obligatoria para poder crear una nota.');
      return;
    }

    const nuevaNota = {
      id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
      titulo: titulo.trim(),
      descripcion: descripcion.trim(),
      importante
    };

    alAgregarNota(nuevaNota);

    setTitulo('');
    setDescripcion('');
    setImportante(false);
    setError('');
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <div className="form-inline">
        <input 
          type="text" 
          placeholder="Título" 
          value={titulo} 
          onChange={(e) => setTitulo(e.target.value)} 
        />
        <input 
          type="text" 
          placeholder="Descripción *" 
          value={descripcion} 
          className={error ? 'input-error' : ''}
          onChange={(e) => {
            setDescripcion(e.target.value);
            if (e.target.value.trim()) setError(''); 
          }} 
        />
        <label className="checkbox-container">
          <input 
            type="checkbox" 
            checked={importante} 
            onChange={(e) => setImportante(e.target.checked)} 
          /> ¡Importante!
        </label>
        <button type="submit" className="btn-add">AGREGAR</button>
      </div>
      
      {error && <span className="error-text">{error}</span>}
    </form>
  );
};