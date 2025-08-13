import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../CSS/estilo.css';

export default function Registro() {
  const navigate = useNavigate();
  const [correo, setCorreo] = useState('');
  const [clave, setClave] = useState('');
  const [error, setError] = useState('');

  const validarEmail = (email) => /\S+@\S+\.\S+/.test(email);

  const handleRegistro = async () => {
    setError('');

    if (!correo || !clave) {
      setError('Todos los campos son obligatorios');
      return;
    }

    if (!validarEmail(correo)) {
      setError('Correo inválido');
      return;
    }

    if (clave.length < 6) {
      setError('La contraseña debe tener al menos 6 caracteres');
      return;
    }

    try {
      const existe = await fetch(`http://localhost:3001/usuarios?correo=${correo}`);
      const usuarios = await existe.json();

      if (usuarios.length > 0) {
        setError('El correo ya está registrado');
        return;
      }

      const nuevoUsuario = {
        correo,
        clave,
        rol: 'usuario'
      };

      await fetch('http://localhost:3001/usuarios', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(nuevoUsuario)
      });

      alert('Registro exitoso. Ahora puedes iniciar sesión.');
      navigate('/');
    } catch (error) {
      console.error('Error en el registro:', error);
      setError('Error en el servidor. Intenta más tarde.');
    }
  };

  return (
    <div className="contenedor">
      <div className="formulario">
        <h1>Registro</h1>

        <label>Correo</label>
        <input
          type="email"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
        />

        <label>Contraseña</label>
        <input
          type="password"
          value={clave}
          onChange={(e) => setClave(e.target.value)}
        />

        {error && <p className="error">{error}</p>}

        <button className="boton-principal" onClick={handleRegistro}>
          Registrarse
        </button>

        <button className="boton-principal" onClick={() => navigate('/')}>
          Regresar
        </button>
      </div>
    </div>
  );
}
