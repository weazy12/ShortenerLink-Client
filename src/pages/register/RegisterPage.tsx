import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/auth/useAuth';
import { ROUTES } from '@/const/routes';
import '../login/LoginPage.scss';

export const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await register(firstName, lastName, email, password);
      navigate(ROUTES.LOGIN);
    } catch {
      setError('Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h1 className="auth-form__title">Create Account</h1>
        <div className="auth-form__row">
          <div className="auth-form__field">
            <label className="auth-form__label">First Name</label>
            <input
              className="auth-form__input"
              type="text"
              placeholder="John"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              disabled={loading}
              required
            />
          </div>
          <div className="auth-form__field">
            <label className="auth-form__label">Last Name</label>
            <input
              className="auth-form__input"
              type="text"
              placeholder="Doe"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              disabled={loading}
              required
            />
          </div>
        </div>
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
          {loading ? 'Creating account...' : 'Register'}
        </button>
        <p className="auth-form__footer">
          Already have an account?{' '}
          <Link to={ROUTES.LOGIN} className="auth-form__link">Sign In</Link>
        </p>
      </form>
    </div>
  );
};
