import { useState, useMemo } from 'react';
import { KORIDOR_LIST } from '../../domain/entities/DesaPotensi';
import { FilterSpatialDataUseCase } from '../../application/usecases/FilterSpatialDataUseCase';
import { MapWorkspaceCanvas } from '../components/MapWorkspaceCanvas';
import { LayerControlPanel } from '../components/LayerControlPanel';

const filterUseCase = new FilterSpatialDataUseCase();

export function MapExplorerPage({ desaList, umkmList, boundaryGeoJson, initialFilter = {} }) {
  const [filters, setFilters] = useState({
    search: initialFilter.search || '',
    kecamatan: initialFilter.kecamatan || '',
    koridor: initialFilter.koridor || '',
    jenis: initialFilter.jenis || ''
  });
  const [layers, setLayers] = useState({ boundary: true, potensi: true, umkm: true });
  const [basemap, setBasemap] = useState('osm');
  const [selected, setSelected] = useState(null);

  const kecamatans = useMemo(
    () => [...new Set(desaList.map((d) => d.kecamatan).filter(Boolean))].sort(),
    [desaList]
  );

  const { filteredDesa, filteredUmkm } = useMemo(
    () => filterUseCase.execute(desaList, umkmList, filters),
    [desaList, umkmList, filters]
  );

  return (
    <main className="container-flex">
      <div className="flex-row-wrap" style={{ background: 'var(--surface)', padding: 14, borderRadius: 14, border: '1px solid var(--border)' }}>
        <input
          style={{ flex: '2 1 200px', padding: '9px 12px', borderRadius: 8, border: '1px solid var(--border)' }}
          placeholder="Cari desa, produk, atau UMKM..."
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        />
        <select
          style={{ flex: '1 1 150px', padding: '9px 12px', borderRadius: 8, border: '1px solid var(--border)' }}
          value={filters.kecamatan}
          onChange={(e) => setFilters({ ...filters, kecamatan: e.target.value })}
        >
          <option value="">Semua Kecamatan</option>
          {kecamatans.map((k) => <option key={k} value={k}>{k}</option>)}
        </select>
        <select
          style={{ flex: '1 1 150px', padding: '9px 12px', borderRadius: 8, border: '1px solid var(--border)' }}
          value={filters.koridor}
          onChange={(e) => setFilters({ ...filters, koridor: e.target.value })}
        >
          <option value="">Semua Koridor</option>
          {KORIDOR_LIST.map((k) => <option key={k} value={k}>Koridor {k}</option>)}
        </select>
        <select
          style={{ flex: '1 1 155px', padding: '9px 12px', borderRadius: 8, border: '1px solid var(--border)' }}
          value={filters.jenis}
          onChange={(e) => setFilters({ ...filters, jenis: e.target.value })}
        >
          <option value="">Semua Kategori Potensi</option>
          <option value="segar">Segar</option>
          <option value="olahan">Olahan</option>
          <option value="non_pertanian">Non-Pertanian</option>
        </select>
        <select
          style={{ flex: '1 1 140px', padding: '9px 12px', borderRadius: 8, border: '1px solid var(--border)' }}
          value={basemap}
          onChange={(e) => setBasemap(e.target.value)}
        >
          <option value="osm">Basemap: OpenStreetMap</option>
          <option value="carto">Basemap: Carto Light</option>
          <option value="satellite">Basemap: Satelit Esri</option>
        </select>
      </div>

      <div className="workspace-split">
        <div className="map-panel">
          <MapWorkspaceCanvas
            boundaryGeoJson={boundaryGeoJson}
            desaList={filteredDesa}
            umkmList={filteredUmkm}
            layers={layers}
            basemap={basemap}
            onSelectItem={setSelected}
          />
        </div>

        <aside className="side-panel">
          <LayerControlPanel
            layers={layers}
            onToggleLayer={(key, val) => setLayers((prev) => ({ ...prev, [key]: val }))}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <strong style={{ fontSize: 15 }}>Detail Atribut Lokasi</strong>
            {!selected ? (
              <p style={{ margin: 0, color: 'var(--muted)', fontSize: 14 }}>
                Klik titik potensi desa atau titik UMKM pada peta untuk melihat detail lengkap.
              </p>
            ) : selected.type === 'desa' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 14 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--primary)' }}>
                  KORIDOR {selected.item.koridor.toUpperCase()} · {selected.item.kecamatan}
                </span>
                <h3 style={{ margin: 0 }}>{selected.item.desa_kelur}</h3>
                <div><strong>Potensi Utama:</strong> {selected.item.potensi_ut}</div>
                {selected.item.getPotensiArray().slice(1).map((p, idx) => (
                  <div key={idx}><strong>Potensi {idx + 2}:</strong> {p}</div>
                ))}
                <small style={{ color: 'var(--muted)' }}>
                  Segar: {selected.item.jml_segar} · Olahan: {selected.item.jml_olahan} · Non-Pert.: {selected.item.jml_non_pe}
                </small>
                <small style={{ color: 'var(--muted)' }}>
                  Koordinat: {selected.item.latitude}, {selected.item.longitude}
                </small>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 14 }}>
                <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent)' }}>
                  UMKM · {selected.item.kecamatan}
                </span>
                <h3 style={{ margin: 0 }}>{selected.item.nama_usaha}</h3>
                <div><strong>Produk:</strong> {selected.item.produk_ung}</div>
                <div><strong>Desa:</strong> {selected.item.desa_kelur}</div>
                <div><strong>Alamat:</strong> {selected.item.alamat || '-'}</div>
              </div>
            )}
          </div>
        </aside>
      </div>
    </main>
  );
}