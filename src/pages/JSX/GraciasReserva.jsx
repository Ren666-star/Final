import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import '../CSS/GraciasReserva.css';

const GraciasReserva = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const datos = state || {};

  return (
    <div className="gracias-container">
      <div className="gracias-box">
        <h1>¡Gracias por tu reserva, {datos.cliente}!</h1>
        <p>Tu reserva ha sido confirmada correctamente.</p>

        <div className="reserva-details">
          <h2>Detalles de tu reserva:</h2>
          <p><strong>Fecha:</strong> {datos.fecha}</p>
          <p><strong>Hora:</strong> {datos.hora}</p>
          <p><strong>Mesa:</strong> {datos.mesa}</p>
          <p><strong>Personas:</strong> {datos.comensales}</p>
        </div>

        <p>Hemos enviado un correo de confirmación a {datos.correo}</p>

        <button className="salir-btn" onClick={() => navigate('/menu')}>
          Volver al inicio
        </button>
      </div>
    </div>
  );
};

export default GraciasReserva;
