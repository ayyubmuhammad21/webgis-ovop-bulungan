import { useState, useEffect } from 'react';
import { KORIDOR_LIST } from '../../domain/entities/DesaPotensi';

export function FeatureEditorForm({ targetType, initialData, pickedCoords, onSave, onCancel }) {
  const [form, setForm] = useState({});
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (targetType === 'desa') {
      setForm({
        id: initialData?.id || null,
        no: initialData?.no || '',
        koridor: initialData?.koridor || 'Perkotaan',
        kecamatan: initialData?.kecamatan || '',
        desa_kelur: initialData?.desa_kelur || '',
        latitude: initialData?.latitude ?? 2.85,
        longitude: initialData?.longitude ?? 117.35,
        potensi_ut: initialData?.potensi_ut || '',
        potensi_pe: initialData?.potensi_pe || '',
        potensi__1: initialData?.potensi__1 || '',
        potensi__2: initialData?.potensi__2 || '',
        potensi__3: initialData?.potensi__3 || '',
        jml_segar: initialData?.jml_segar ?? 0,
        jml_olahan: initialData?.jml_olahan ?? 0,
        jml_non_pe: initialData?.jml_non_pe ?? 0,
        keterangan: initialData?.keterangan || ''
      });
    } else {
      setForm({
        id: initialData?.id || null,
        kecamatan: initialData?.kecamatan || '',
        desa_kelur: initialData?.desa_kelur || '',
        nama_usaha: initialData?.nama_usaha || '',
        produk_ung: initialData?.produk_ung || '',
        alamat: initialData?.alamat || '',
        latitude: initialData?.latitude ?? 2.85,
        longitude: initialData?.longitude ?? 117.35
      });
    }
    setError('');
  }, [targetType, initialData]);

  useEffect(() => {
    if (pickedCoords) {
      setForm((prev) => ({
        ...prev,
        latitude: pickedCoords.latitude,
        longitude: pickedCoords.longitude
      }));
    }
  }, [pickedCoords]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);
    try {
      await onSave(form);
    } catch (err) {
      setError(err.message || 'Gagal menyimpan data.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="form-stack" onSubmit={handleSubmit}>
      <strong>{form.id ? 'Edit Data Spasial' : 'Tambah Data Baru'}</strong>
      <small style={{ color: 'var(--muted)' }}>
        Klik pada peta untuk memindahkan titik merah dan mengisi koordinat otomatis.
      </small>

      {error && (
        <div style={{ padding: 10, borderRadius: 8, background: '#fee2e2', color: '#991b1b', fontSize: 13 }}>
          {error}
        </div>
      )}

      {targetType === 'desa' ? (
        <>
          <label>
            Koridor
            <select value={form.koridor || 'Perkotaan'} onChange={(e) => setForm({ ...form, koridor: e.target.value })}>
              {KORIDOR_LIST.map((k) => (
                <option key={k} value={k}>{k}</option>
              ))}
            </select>
          </label>
          <label>
            Kecamatan
            <input required value={form.kecamatan || ''} onChange={(e) => setForm({ ...form, kecamatan: e.target.value })} />
          </label>
          <label>
            Desa / Kelurahan
            <input required value={form.desa_kelur || ''} onChange={(e) => setForm({ ...form, desa_kelur: e.target.value })} />
          </label>
          <div className="flex-row-wrap">
            <label style={{ flex: '1 1 120px' }}>
              Latitude
              <input type="number" step="any" required value={form.latitude ?? ''} onChange={(e) => setForm({ ...form, latitude: e.target.value })} />
            </label>
            <label style={{ flex: '1 1 120px' }}>
              Longitude
              <input type="number" step="any" required value={form.longitude ?? ''} onChange={(e) => setForm({ ...form, longitude: e.target.value })} />
            </label>
          </div>
          <label>
            Potensi Utama
            <input required value={form.potensi_ut || ''} onChange={(e) => setForm({ ...form, potensi_ut: e.target.value })} />
          </label>
          <label>
            Potensi Pendukung 1
            <input value={form.potensi_pe || ''} onChange={(e) => setForm({ ...form, potensi_pe: e.target.value })} />
          </label>
          <label>
            Potensi Pendukung 2
            <input value={form.potensi__1 || ''} onChange={(e) => setForm({ ...form, potensi__1: e.target.value })} />
          </label>
          <div className="flex-row-wrap">
            <label style={{ flex: '1 1 80px' }}>
              Segar
              <input type="number" min="0" value={form.jml_segar ?? 0} onChange={(e) => setForm({ ...form, jml_segar: e.target.value })} />
            </label>
            <label style={{ flex: '1 1 80px' }}>
              Olahan
              <input type="number" min="0" value={form.jml_olahan ?? 0} onChange={(e) => setForm({ ...form, jml_olahan: e.target.value })} />
            </label>
            <label style={{ flex: '1 1 80px' }}>
              Non-Pert.
              <input type="number" min="0" value={form.jml_non_pe ?? 0} onChange={(e) => setForm({ ...form, jml_non_pe: e.target.value })} />
            </label>
          </div>
        </>
      ) : (
        <>
          <label>
            Nama Usaha UMKM
            <input required value={form.nama_usaha || ''} onChange={(e) => setForm({ ...form, nama_usaha: e.target.value })} />
          </label>
          <label>
            Produk Unggulan
            <input required value={form.produk_ung || ''} onChange={(e) => setForm({ ...form, produk_ung: e.target.value })} />
          </label>
          <label>
            Kecamatan
            <input required value={form.kecamatan || ''} onChange={(e) => setForm({ ...form, kecamatan: e.target.value })} />
          </label>
          <label>
            Desa / Kelurahan
            <input required value={form.desa_kelur || ''} onChange={(e) => setForm({ ...form, desa_kelur: e.target.value })} />
          </label>
          <label>
            Alamat
            <input value={form.alamat || ''} onChange={(e) => setForm({ ...form, alamat: e.target.value })} />
          </label>
          <div className="flex-row-wrap">
            <label style={{ flex: '1 1 120px' }}>
              Latitude
              <input type="number" step="any" required value={form.latitude ?? ''} onChange={(e) => setForm({ ...form, latitude: e.target.value })} />
            </label>
            <label style={{ flex: '1 1 120px' }}>
              Longitude
              <input type="number" step="any" required value={form.longitude ?? ''} onChange={(e) => setForm({ ...form, longitude: e.target.value })} />
            </label>
          </div>
        </>
      )}

      <div className="flex-row-wrap" style={{ marginTop: 6 }}>
        <button type="submit" className="btn-emerald" disabled={saving}>
          {saving ? 'Menyimpan...' : 'Simpan ke Database'}
        </button>
        <button type="button" className="btn-outline" onClick={onCancel}>
          Batal
        </button>
      </div>
    </form>
  );
}
