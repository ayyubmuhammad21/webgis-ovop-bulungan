import { useState } from 'react';

export function LandingPage({ summary, onNavigateToMap, onSelectKoridor }) {
  const [searchText, setSearchText] = useState('');
  const quickChips = ['Kakao', 'Perikanan', 'Kerajinan', 'Padi', 'UMKM'];

  const handleSearch = (e) => {
    e.preventDefault();
    onNavigateToMap({ search: searchText });
  };

  return (
    <main className="container-flex">
      <section className="hero-banner">
        <div className="hero-copy">
          <span className="hero-eyebrow">One Village One Product · Kabupaten Bulungan</span>
          <h1 className="hero-title">Memetakan Kekayaan Desa & UMKM Unggulan Bulungan</h1>
          <p style={{ margin: 0, color: 'var(--muted)', fontSize: 16 }}>
            Portal informasi spasial potensi komoditas desa, produk olahan, dan pelaku UMKM di seluruh koridor pembangunan Kabupaten Bulungan.
          </p>

          <form className="hero-search-row" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Cari desa, komoditas unggulan, atau produk UMKM..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
            <button type="submit" className="btn-emerald">
              Cari di Peta
            </button>
          </form>

          <div className="chip-row">
            {quickChips.map((chip) => (
              <button
                key={chip}
                type="button"
                className="chip"
                onClick={() => onNavigateToMap({ search: chip === 'UMKM' ? '' : chip })}
              >
                {chip}
              </button>
            ))}
          </div>
        </div>

        <aside className="hero-visual-card">
          <small style={{ opacity: 0.8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Eksplorasi Spasial Terpadu
          </small>
          <h3 style={{ margin: 0, fontSize: 20 }}>5 Koridor Ekonomi Wilayah</h3>
          <p style={{ margin: 0, opacity: 0.88, fontSize: 14 }}>
            Menghubungkan potensi pertanian segar, industri olahan desa, kerajinan lokal, dan jejaring UMKM secara terstruktur.
          </p>
          <button
            type="button"
            className="btn-emerald"
            style={{ alignSelf: 'flex-start', marginTop: 6 }}
            onClick={() => onNavigateToMap({})}
          >
            Buka Peta Interaktif →
          </button>
        </aside>
      </section>

      <section className="flex-row-wrap" aria-label="Statistik Utama">
        <div className="metric-card">
          <strong>{summary.metrics.totalDesa}</strong>
          <span style={{ color: 'var(--muted)', fontSize: 14 }}>Desa / Kelurahan Terpetakan</span>
        </div>
        <div className="metric-card">
          <strong>{summary.metrics.totalKecamatan}</strong>
          <span style={{ color: 'var(--muted)', fontSize: 14 }}>Kecamatan</span>
        </div>
        <div className="metric-card">
          <strong>{summary.metrics.totalUmkm}</strong>
          <span style={{ color: 'var(--muted)', fontSize: 14 }}>Lokasi UMKM Aktif</span>
        </div>
        <div className="metric-card">
          <strong>{summary.metrics.totalPotensi}</strong>
          <span style={{ color: 'var(--muted)', fontSize: 14 }}>Potensi Unggulan Tercatat</span>
        </div>
      </section>

      <section style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <h2 style={{ margin: 0, fontSize: 20 }}>Koridor Pembangunan Wilayah</h2>
        <div className="flex-row-wrap">
          {summary.koridorSummary.map((k) => (
            <div
              key={k.name}
              className="koridor-card"
              style={{ borderTop: `4px solid ${k.color}` }}
              onClick={() => onSelectKoridor(k.name)}
            >
              <strong>Koridor {k.name}</strong>
              <span style={{ fontSize: 13, color: 'var(--primary-dark)', fontWeight: 600 }}>
                {k.desaCount} Desa
              </span>
              <small style={{ color: 'var(--muted)' }}>
                {k.highlights.length ? k.highlights.join(', ') : 'Potensi beragam'}
              </small>
            </div>
          ))}
        </div>
      </section>

      <section style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <h2 style={{ margin: 0, fontSize: 20 }}>
          Semua Potensi Desa ({summary.featuredDesa.length}) & UMKM ({summary.featuredUmkm.length})
        </h2>
        <div className="scroll-cards-row">
          {summary.featuredDesa.map((d) => (
            <div key={d.id || `${d.kecamatan}-${d.desa_kelur}`} className="showcase-card">
              <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--primary)' }}>
                POTENSI DESA · KORIDOR {d.koridor.toUpperCase()}
              </span>
              <strong style={{ fontSize: 17 }}>{d.potensi_ut}</strong>
              <span style={{ fontSize: 14, color: 'var(--muted)' }}>
                Desa {d.desa_kelur}, Kec. {d.kecamatan}
              </span>
              {d.getPotensiArray().length > 1 && (
                <small style={{ color: 'var(--muted)' }}>
                  Lainnya: {d.getPotensiArray().slice(1).join(', ')}
                </small>
              )}
            </div>
          ))}

          {summary.featuredUmkm.map((u) => (
            <div key={u.id || `${u.nama_usaha}-${u.desa_kelur}`} className="showcase-card">
              <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent)' }}>
                UMKM LOKAL · {u.kecamatan.toUpperCase()}
              </span>
              <strong style={{ fontSize: 17 }}>{u.nama_usaha}</strong>
              <span style={{ fontSize: 14, color: 'var(--muted)' }}>
                Produk: {u.produk_ung} ({u.desa_kelur})
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="cta-banner">
        <div>
          <h3 style={{ margin: 0, fontSize: 22 }}>Jelajahi Sebaran Spasial Secara Interaktif</h3>
          <p style={{ margin: '4px 0 0', opacity: 0.85 }}>
            Tumpuk layer batas administrasi desa, titik potensi komoditas, dan lokasi UMKM dalam satu peta.
          </p>
        </div>
        <button type="button" className="btn-emerald" onClick={() => onNavigateToMap({})}>
          Buka Peta Sebaran
        </button>
      </section>
    </main>
  );
}
