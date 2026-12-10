import React, { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { ADMIN_USER } from '../../auth/adminAuth';
import { useApp } from '../../context/AppContext';
import '../../admin/admin.css';

export default function AdminLogin() {
  const { adminSession, loginAdmin } = useApp();
  const navigate = useNavigate();
  const [identity, setIdentity] = useState(ADMIN_USER.username);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (adminSession) return <Navigate to="/admin" replace />;

  const onSubmit = (event) => {
    event.preventDefault();
    const result = loginAdmin(identity, password);
    if (!result.ok) {
      setError('Usuario o contraseña incorrectos.');
      return;
    }
    navigate('/admin', { replace: true });
  };

  return (
    <div className="admin-login-wrap">
      <form className="admin-login" onSubmit={onSubmit}>
        <h1>Administrador Yaco</h1>
        <p>Acceso simulado. La sesión vive solo en este navegador.</p>
        {error ? <p className="admin-error">{error}</p> : null}
        <label>
          Usuario o correo
          <input
            value={identity}
            onChange={(event) => setIdentity(event.target.value)}
            autoComplete="username"
            required
          />
        </label>
        <label>
          Contraseña
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
            required
          />
        </label>
        <button type="submit">Entrar</button>
        <div className="admin-demo">
          <div>
            Usuario: <code>{ADMIN_USER.username}</code>
          </div>
          <div>
            Correo: <code>{ADMIN_USER.email}</code>
          </div>
          <div>
            Contraseña: <code>{ADMIN_USER.password}</code>
          </div>
        </div>
        <p>
          <Link to="/">Volver al sitio</Link>
        </p>
      </form>
    </div>
  );
}
