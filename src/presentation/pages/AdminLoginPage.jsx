import { useState } from 'react';

export function AdminLoginPage({ onLogin, isSupabaseConfigured }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await onLogin(email, password);
    } catch (err) {
      setError(err.message || 'Gagal masuk.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-center">
      <form className="login-box" onSubmit={handleSubmit}>
        <div>
          <span className="hero-eyebrow">Akses Terbatas</span>
          <h2 style={{ margin: '8px 0 4px' }}>Masuk Panel Admin</h2>
          <p style={{ margin: 0, color: 'var(--muted)', fontSize: 14 }}>
            Gunakan akun administrator terverifikasi Supabase untuk mengelola data spasial.
          </p>
        </div>

        {!isSupabaseConfigured && (
          <div style={{ padding: 10, borderRadius: 8, background: '#fef3c7', color: '#92400e', fontSize: 13 }}>
            Mode Demo Lokal aktif: isi <code>VITE_SUPABASE_URL</code> dan <code>VITE_SUPABASE_ANON_KEY</code> pada file <code>.env</code> untuk mengaktifkan Login Admin.
          </div>
        )}

        {error && (
          <div style={{ padding: 10, borderRadius: 8, background: '#fee2e2', color: '#991b1b', fontSize: 13 }}>
            {error}
          </div>
        )}

        <div className="form-stack">
          <label>
            Email Admin
            <input
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <label>
            Kata Sandi
            <input
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
        </div>

        <button type="submit" className="btn-primary" disabled={loading}>
          {loading ? 'Memverifikasi...' : 'Masuk ke Workspace'}
        </button>
      </form>
    </div>
  );
}
