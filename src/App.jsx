import React, { useState, useEffect } from 'react';
import { Formulario } from './components/Formulario';
import { Nota } from './components/Notas';

export default function App() {
  const [notas, setNotas] = useState(() => {
    try {
      const notasGuardadas = localStorage.getItem('sticky_notes_react');
      return notasGuardadas ? JSON.parse(notasGuardadas) : [];
    } catch (err) {
      console.error("Error al leer", err);
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('sticky_notes_react', JSON.stringify(notas));
    } catch (err) {
      console.error("Error al guardar", err);
    }
  }, [notas]);

  const agregarNota = (nuevaNota) => {
    setNotas((prevNotas) => [...prevNotas, nuevaNota]);
  };

  const eliminarNota = (id) => {
    setNotas((prevNotas) => prevNotas.filter(nota => nota.id !== id));
  };

  return (
    <div className="container">
      <h1>Lista de Notas</h1>
      
      <Formulario alAgregarNota={agregarNota} />

      <div className="notes-grid">
        {notas.map((nota) => (
          <Nota 
            key={nota.id} 
            {...nota} 
            alEliminar={eliminarNota} 
          />
        ))}
      </div>
    </div>
  );
}