import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

function SignupPage() {
  const [form, setForm] = useState({ name: '', email: '' });
  const [error, setError] = useState('');
  const { signUp } = useAppContext();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      setError('Please enter a name and email.');
      return;
    }

    signUp(form);
    navigate('/products');
  };

  return (
    <section className="page-card">
      <p className="section-eyebrow">Start your routine</p>
      <h2 className="section-title">Create your account</h2>
      <p style={{ color: '#475569', marginBottom: '1.5rem' }}>
        Sign up to save your cart and enjoy a simple checkout experience.
      </p>
      <form onSubmit={handleSubmit} className="form-card">
        <label>
          Name
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Your name"
          />
        </label>
        <label>
          Email
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
          />
        </label>
        {error && <p className="form-error">{error}</p>}
        <button type="submit" className="cta-button">
          Sign up now
        </button>
      </form>
    </section>
  );
}

export default SignupPage;
