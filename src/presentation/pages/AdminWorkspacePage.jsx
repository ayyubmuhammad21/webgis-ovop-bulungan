import { useState } from 'react';
import { MapWorkspaceCanvas } from '../components/MapWorkspaceCanvas';
import { LayerControlPanel } from '../components/LayerControlPanel';
import { FeatureEditorForm } from '../components/FeatureEditorForm';
import { BoundaryLoader } from '../../infrastructure/geojson/BoundaryLoader';

export function AdminWorkspacePage({
  desaList,
  umkmList,
  boundaryGeoJson,
  onUpdateBoundary,
  manageUseCase,
  onDataChanged
}) {
  const [activeLayerType, setActiveLayerType] = useState('desa');
  const [layers, setLayers] = useState({ boundary: true, potensi: true, umkm: true });
  const [editingItem, setEditingItem] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [pickedCoords, setPickedCoords] = useState(null);

  const handleSave = async (formData) => {
    if (activeLayerType === 'desa') {
      await manageUseCase.saveDesa(formData);
    } else {
      await manageUseCase.saveUmkm(formData);
    }
    setIsFormOpen(false);
    setEditingItem(null);
    setPickedCoords(null);
    await onDataChanged();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Hapus data titik spasial ini secara permanen?')) return;
    if (activeLayerType === 'desa') {
      await manageUseCase.deleteDesa(id);
    } else {
      await manageUseCase.deleteUmkm(id);
    }
    await onDataChanged();
  };

  const handleUploadGeoJson = async (file) => {
    try {
      const geojson = await BoundaryLoader.persistUploadedFile(file);
      onUpdateBoundary(geojson);
      alert('Batas wilayah berhasil disimpan dan akan tetap ada setelah refresh.');
    } catch (err) {
      alert(err.message);
    }
  };

  const records = activeLayerType === 'desa' ? desaList : umkmList;

  return (
    <main className="container-flex">
      <div className="flex-row-wrap" style={{ justifyContent: 'space-between', alignItems: 'center', background: 'var(--navy)', color: '#fff', padding: '14px 20px', borderRadius: 14 }}>
        <div>
          <strong>Workspace Editor Spasial Admin</strong>
          <small style={{ display: 'block', opacity: 0.8 }}>
            Tumpuk layer batas wilayah, klik peta untuk menentukan titik koordinat, dan kelola atribut.
          </small>
        </div>

        <div className="flex-row-wrap">
          <select
            style={{ padding: '8px 12px', borderRadius: 8, border: 'none' }}
            value={activeLayerType}
            onChange={(e) => {
              setActiveLayerType(e.target.value);
              setIsFormOpen(false);
              setEditingItem(null);
            }}
          >
            <option value="desa">Layer: Potensi Desa</option>
            <option value="umkm">Layer: Lokasi UMKM</option>
          </select>

          <button
            type="button"
            className="btn-emerald"
            onClick={() => {
              setEditingItem(null);
              setPickedCoords({ latitude: 2.85, longitude: 117.35 });
              setIsFormOpen(true);
            }}
          >
            + Tambah Titik Baru
          </button>
        </div>
      </div>

      <div className="workspace-split">
        <aside className="side-panel">
          <LayerControlPanel
            layers={layers}
            onToggleLayer={(key, val) => setLayers((prev) => ({ ...prev, [key]: val }))}
            onUploadGeoJson={handleUploadGeoJson}
          />

          {isFormOpen ? (
            <FeatureEditorForm
              targetType={activeLayerType}
              initialData={editingItem}
              pickedCoords={pickedCoords}
              onSave={handleSave}
              onCancel={() => {
                setIsFormOpen(false);
                setEditingItem(null);
                setPickedCoords(null);
              }}
            />
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 380, overflowY: 'auto' }}>
              <strong>Daftar Data ({records.length})</strong>
              {records.map((rec) => (
                <div
                  key={rec.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 8,
                    padding: '8px 10px',
                    border: '1px solid var(--border)',
                    borderRadius: 8
                  }}
                >
                  <div style={{ fontSize: 13 }}>
                    <strong>{rec.desa_kelur || rec.nama_usaha}</strong>
                    <div style={{ color: 'var(--muted)' }}>{rec.potensi_ut || rec.produk_ung}</div>
                  </div>
                  <div style={{ display: 'flex', gap: 4 }}>
                    <button
                      type="button"
                      className="btn-outline"
                      style={{ padding: '4px 8px', fontSize: 12 }}
                      onClick={() => {
                        setEditingItem(rec);
                        setPickedCoords({ latitude: rec.latitude, longitude: rec.longitude });
                        setIsFormOpen(true);
                      }}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn-outline"
                      style={{ padding: '4px 8px', fontSize: 12, color: '#b91c1c' }}
                      onClick={() => handleDelete(rec.id)}
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </aside>

        <div className="map-panel">
          <MapWorkspaceCanvas
            boundaryGeoJson={boundaryGeoJson}
            desaList={desaList}
            umkmList={umkmList}
            layers={layers}
            isEditMode={isFormOpen}
            draftCoords={isFormOpen ? pickedCoords : null}
            onPickCoords={setPickedCoords}
            onSelectItem={({ type, item }) => {
              setActiveLayerType(type);
              setEditingItem(item);
              setPickedCoords({ latitude: item.latitude, longitude: item.longitude });
              setIsFormOpen(true);
            }}
          />
        </div>
      </div>
    </main>
  );
}
