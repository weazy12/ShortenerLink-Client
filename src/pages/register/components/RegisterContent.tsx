import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { ROUTES } from '@/const/routes';
import type { RegisterRequest } from '@/types/auth';
import '../../login/components/LoginContent.scss';

export const RegisterContent = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState<RegisterRequest>({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCredentials((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await register(credentials);
      navigate(ROUTES.LOGIN);
    } catch {
      setError('Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    <button className="back-btn" onClick={() => navigate(ROUTES.HOME)}>← Back to urls</button>
    <div className="auth-page">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h1 className="auth-form__title">Create Account</h1>
        <div className="auth-form__row">
          <div className="auth-form__field">
            <label className="auth-form__label">First Name</label>
            <input
              className="auth-form__input"
              type="text"
              name="firstName"
              placeholder="John"
              value={credentials.firstName}
              onChange={handleChange}
              disabled={loading}
              required
            />
          </div>
          <div className="auth-form__field">
            <label className="auth-form__label">Last Name</label>
            <input
              className="auth-form__input"
              type="text"
              name="lastName"
              placeholder="Doe"
              value={credentials.lastName}
              onChange={handleChange}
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
          {loading ? 'Creating account...' : 'Register'}
        </button>
        <p className="auth-form__footer">
          Already have an account?{' '}
          <Link to={ROUTES.LOGIN} className="auth-form__link">Sign In</Link>
        </p>
      </form>
    </div>
    </>
  );
};