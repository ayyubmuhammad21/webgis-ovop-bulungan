import { supabase, isSupabaseConfigured } from '../supabase/supabaseClient';

const STORAGE_BUCKET = 'gis-layers';
const STORAGE_PATH = 'boundaries/batas_desa_bulungan.geojson';
const LOCAL_CACHE_KEY = 'webgis_bulungan_boundary_geojson_v1';

export class BoundaryLoader {
  static async loadBoundary() {
    // 1. Coba ambil dari Supabase Storage jika sudah terkonfigurasi
    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await supabase.storage
          .from(STORAGE_BUCKET)
          .download(STORAGE_PATH);

        if (!error && data) {
          const text = await data.text();
          const parsed = JSON.parse(text);
          if (parsed && parsed.type === 'FeatureCollection') {
            try {
              localStorage.setItem(LOCAL_CACHE_KEY, text);
            } catch {
              // Abaikan jika penyimpanan lokal penuh
            }
            return parsed;
          }
        }
      } catch {
        // Lanjut ke fallback cache/file statis
      }
    }

    // 2. Coba ambil dari localStorage agar tetap muncul saat refresh
    try {
      const cached = localStorage.getItem(LOCAL_CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed && parsed.type === 'FeatureCollection') return parsed;
      }
    } catch {
      // Abaikan error parse cache
    }

    // 3. Fallback ke file statis /public/data/batas_desa_bulungan.geojson
    try {
      const res = await fetch('/data/batas_desa_bulungan.geojson');
      if (!res.ok) return null;
      const json = await res.json();
      if (json && json.type === 'FeatureCollection') return json;
      return null;
    } catch {
      return null;
    }
  }

  static async persistUploadedFile(file) {
    if (!file) throw new Error('File tidak ditemukan.');
    if (file.size > 15 * 1024 * 1024) {
      throw new Error('Ukuran file GeoJSON maksimal 15 MB.');
    }

    const rawText = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result));
      reader.onerror = () => reject(new Error('Gagal membaca file.'));
      reader.readAsText(file);
    });

    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      throw new Error('File GeoJSON tidak valid atau rusak.');
    }

    if (!parsed || parsed.type !== 'FeatureCollection' || !Array.isArray(parsed.features)) {
      throw new Error('Format harus berupa GeoJSON FeatureCollection.');
    }

    // Simpan ke localStorage agar tetap ada setelah refresh meski mode offline/lokal
    try {
      localStorage.setItem(LOCAL_CACHE_KEY, rawText);
    } catch {
      // Abaikan jika melebihi kuota browser
    }

    // Upload ke Supabase Storage agar tersimpan di cloud lintas perangkat & refresh
    if (isSupabaseConfigured && supabase) {
      const blob = new Blob([rawText], { type: 'application/geo+json' });
      const { error } = await supabase.storage
        .from(STORAGE_BUCKET)
        .upload(STORAGE_PATH, blob, {
          upsert: true,
          contentType: 'application/geo+json'
        });

      if (error) {
        throw new Error(`Tersimpan di browser, tetapi gagal upload ke Supabase Storage: ${error.message}`);
      }
    }

    return parsed;
  }
}