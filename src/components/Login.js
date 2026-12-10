import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import PolicyDialog from './PolicyDialog';
import './Login.css';

export default function Login() {
  const { isAuthenticated, login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [showPolicy, setShowPolicy] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  if (isAuthenticated) {
    return <Navigate to={location.state?.from?.pathname || '/'} replace />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!agreed) {
      setError('Please accept the Terms & Policies to continue.');
      return;
    }
    const success = login(username, password);
    if (success) {
      navigate(location.state?.from?.pathname || '/', { replace: true });
    } else {
      setError('Invalid username or password.');
    }
  };

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={handleSubmit}>
        <h1>Sign In</h1>
        {error && <div className="login-error">{error}</div>}
        <label htmlFor="username">Username</label>
        <input
          id="username"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          autoComplete="username"
          required
        />
        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          required
        />
        <label className="login-checkbox">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => {
              setAgreed(e.target.checked);
              if (e.target.checked) setShowPolicy(true);
            }}
          />
          I agree to the Terms &amp; Policies
        </label>
        <button type="submit">Log In</button>
      </form>
      {showPolicy && <PolicyDialog onClose={() => setShowPolicy(false)} />}
    </div>
  );
}
