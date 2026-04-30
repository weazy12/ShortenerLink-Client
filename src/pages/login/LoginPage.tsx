import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/auth/useAuth';
import { ROUTES } from '@/const/routes';
import './LoginPage.scss';

export const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await login(email, password);
      navigate(ROUTES.HOME);
    } catch {
      setError('Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h1 className="auth-form__title">Sign In</h1>
        <div className="auth-form__field">
          <label className="auth-form__label">Email</label>
          <input
            className="auth-form__input"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
            required
          />
        </div>
        <div className="auth-form__field">
          <label className="auth-form__label">Password</label>
          <input
            className="auth-form__input"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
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
  );
};

