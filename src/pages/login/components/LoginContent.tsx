import { ROUTES } from "@/const/routes";
import { useAuth } from "@/hooks/useAuth";
import type { LoginRequest } from "@/types/auth";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import './LoginContent.scss';

export const LoginContent = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState<LoginRequest>({ email: '', password: '' });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCredentials((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await login(credentials);
      navigate(ROUTES.HOME);
    } catch {
      setError('Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    <button className="back-btn" onClick={() => navigate(ROUTES.HOME)}>← Back to urls</button>
    <div className="auth-page">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h1 className="auth-form__title">Sign In</h1>
        <div className="auth-form__field">
          <label className="auth-form__label">Email</label>
          <input
            className="auth-form__input"
            type="email"
            name="email"
            placeholder="you@example.com"
            value={credentials.email}
            onChange={handleChange}
            disabled={loading}
            required
          />
        </div>
        <div className="auth-form__field">
          <label className="auth-form__label">Password</label>
          <input
            className="auth-form__input"
            type="password"
            name="password"
            placeholder="••••••••"
            value={credentials.password}
            onChange={handleChange}
            disabled={loading}
            required
          />
        </div>
        {error && <span className="auth-form__error">{error}</span>}
        <button className="auth-form__button" type="submit" disabled={loading}>
          {loading ? 'Signing in...' : 'Sign In'}
        </button>
        <p className="auth-form__footer">
          Don't have an account?{' '}
          <Link to={ROUTES.REGISTER} className="auth-form__link">Register</Link>
        </p>
      </form>
    </div>
    </>
  );
};