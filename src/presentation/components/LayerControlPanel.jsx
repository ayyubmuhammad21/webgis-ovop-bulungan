export function LayerControlPanel({ layers, onToggleLayer, onUploadGeoJson }) {
  return (
    <div className="form-stack" style={{ padding: 12, background: 'var(--surface-soft)', borderRadius: 12 }}>
      <strong style={{ fontSize: 14 }}>Tumpukan Layer Peta</strong>

      <label style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
        <span>Titik Potensi Desa (Atas)</span>
        <input
          type="checkbox"
          checked={layers.potensi}
          onChange={(e) => onToggleLayer('potensi', e.target.checked)}
        />
      </label>

      <label style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
        <span>Titik Lokasi UMKM (Atas)</span>
        <input
          type="checkbox"
          checked={layers.umkm}
          onChange={(e) => onToggleLayer('umkm', e.target.checked)}
        />
      </label>

      <label style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
        <span>Poligon Batas Desa (Bawah)</span>
        <input
          type="checkbox"
          checked={layers.boundary}
          onChange={(e) => onToggleLayer('boundary', e.target.checked)}
        />
      </label>

      {onUploadGeoJson && (
        <div style={{ marginTop: 6 }}>
          <label className="btn-outline" style={{ display: 'inline-block', fontSize: 12 }}>
            Muat Batas Wilayah (.geojson)
            <input
              type="file"
              accept=".geojson,.json"
              hidden
              onChange={(e) => e.target.files?.[0] && onUploadGeoJson(e.target.files[0])}
            />
          </label>
        </div>
      )}
    </div>
  );
}
