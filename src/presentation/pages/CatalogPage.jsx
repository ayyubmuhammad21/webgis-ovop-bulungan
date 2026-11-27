import { useState } from 'react';

export function CatalogPage({ desaList, umkmList }) {
  const [query, setQuery] = useState('');
  const q = query.toLowerCase().trim();

  const filteredDesa = desaList.filter(
    (d) => !q || `${d.desa_kelur} ${d.kecamatan} ${d.getPotensiArray().join(' ')}`.toLowerCase().includes(q)
  );
  const filteredUmkm = umkmList.filter(
    (u) => !q || `${u.nama_usaha} ${u.produk_ung} ${u.desa_kelur}`.toLowerCase().includes(q)
  );

  return (
    <main className="container-flex">
      <div className="flex-row-wrap" style={{ justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ margin: 0 }}>Katalog Potensi Desa & UMKM</h2>
        <input
          style={{ flex: '1 1 260px', maxWidth: 380, padding: '10px 14px', borderRadius: 10, border: '1px solid var(--border)' }}
          placeholder="Cari komoditas, desa, atau nama UMKM..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="flex-row-wrap">
        {filteredDesa.map((d) => (
          <div key={d.id || d.desa_kelur} className="showcase-card">
            <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--primary)' }}>
              {d.kecamatan} · Koridor {d.koridor}
            </span>
            <strong>{d.desa_kelur}</strong>
            <div style={{ fontSize: 13, color: 'var(--muted)' }}>
              {d.getPotensiArray().join(' • ')}
            </div>
          </div>
        ))}
        {filteredUmkm.map((u) => (
          <div key={u.id || u.nama_usaha} className="showcase-card">
            <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent)' }}>
              UMKM · {u.kecamatan}
            </span>
            <strong>{u.nama_usaha}</strong>
            <div style={{ fontSize: 13, color: 'var(--muted)' }}>
              {u.produk_ung} — {u.desa_kelur}
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
