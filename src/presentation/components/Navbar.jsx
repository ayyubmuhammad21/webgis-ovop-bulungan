export function Navbar({ activeTab, onChangeTab, adminUser, onLogout }) {
  const menus = [
    { id: 'beranda', label: 'Beranda' },
    { id: 'peta', label: 'Peta Interaktif' },
    { id: 'produk', label: 'Potensi & UMKM' },
    { id: 'statistik', label: 'Statistik' }
  ];

  return (
    <header className="navbar">
      <div className="brand-box" onClick={() => onChangeTab('beranda')} style={{ cursor: 'pointer' }}>
        <div className="brand-badge">WB</div>
        <div>
          <strong style={{ display: 'block', fontSize: 16 }}>WebGIS Potensi Desa Bulungan</strong>
          <small style={{ color: 'var(--muted)', fontSize: 12 }}>
            One Village One Product · Kabupaten Bulungan
          </small>
        </div>
      </div>

      <nav className="nav-links" aria-label="Navigasi Utama">
        {menus.map((m) => (
          <button
            key={m.id}
            className={`nav-btn ${activeTab === m.id ? 'active' : ''}`}
            onClick={() => onChangeTab(m.id)}
          >
            {m.label}
          </button>
        ))}

        {adminUser ? (
          <>
            <button
              className={`nav-btn ${activeTab === 'admin' ? 'active' : ''}`}
              onClick={() => onChangeTab('admin')}
            >
              Workspace Admin
            </button>
            <button className="btn-outline" onClick={onLogout}>
              Keluar
            </button>
          </>
        ) : (
          <button className="btn-primary" onClick={() => onChangeTab('admin')}>
            Masuk Admin
          </button>
        )}
      </nav>
    </header>
  );
}
