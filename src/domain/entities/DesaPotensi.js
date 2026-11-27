import { sanitizeText, isValidCoordinate } from '../../shared/security/sanitizer';

export const KORIDOR_LIST = ['Perkotaan', 'Utara', 'Pesisir', 'Selatan', 'Barat'];

export const KORIDOR_COLORS = {
  Perkotaan: '#0f766e',
  Utara: '#1d4ed8',
  Pesisir: '#0284c7',
  Selatan: '#d97706',
  Barat: '#6d28d9'
};

export class DesaPotensi {
  constructor(raw = {}) {
    this.id = raw.id || null;
    this.no = sanitizeText(raw.no, 20);
    this.koridor = KORIDOR_LIST.includes(raw.koridor) ? raw.koridor : 'Perkotaan';
    this.kecamatan = sanitizeText(raw.kecamatan, 100);
    this.desa_kelur = sanitizeText(raw.desa_kelur, 120);
    this.latitude = Number(raw.latitude) || 0;
    this.longitude = Number(raw.longitude) || 0;

    this.potensi_ut = sanitizeText(raw.potensi_ut, 150);
    this.potensi_pe = sanitizeText(raw.potensi_pe, 150);
    this.potensi__1 = sanitizeText(raw.potensi__1, 150);
    this.potensi__2 = sanitizeText(raw.potensi__2, 150);
    this.potensi__3 = sanitizeText(raw.potensi__3, 150);

    this.jml_segar = Math.max(0, parseInt(raw.jml_segar, 10) || 0);
    this.jml_olahan = Math.max(0, parseInt(raw.jml_olahan, 10) || 0);
    this.jml_non_pe = Math.max(0, parseInt(raw.jml_non_pe, 10) || 0);
    this.total_pote = this.jml_segar + this.jml_olahan + this.jml_non_pe;
    this.keterangan = sanitizeText(raw.keterangan, 250);
    this.is_approx = Boolean(raw.is_approx);
  }

  getPotensiArray() {
    return [
      this.potensi_ut,
      this.potensi_pe,
      this.potensi__1,
      this.potensi__2,
      this.potensi__3
    ].filter(Boolean);
  }

  validate() {
    const errors = [];
    if (!this.desa_kelur) errors.push('Nama Desa/Kelurahan wajib diisi.');
    if (!this.kecamatan) errors.push('Nama Kecamatan wajib diisi.');
    if (!this.potensi_ut) errors.push('Potensi Utama wajib diisi.');
    if (!isValidCoordinate(this.latitude, this.longitude)) {
      errors.push('Koordinat Latitude/Longitude tidak valid.');
    }
    return { valid: errors.length === 0, errors };
  }

  toPersistencePayload() {
    return {
      no: this.no,
      koridor: this.koridor,
      kecamatan: this.kecamatan,
      desa_kelur: this.desa_kelur,
      latitude: this.latitude,
      longitude: this.longitude,
      potensi_ut: this.potensi_ut,
      potensi_pe: this.potensi_pe,
      potensi__1: this.potensi__1,
      potensi__2: this.potensi__2,
      potensi__3: this.potensi__3,
      jml_segar: this.jml_segar,
      jml_olahan: this.jml_olahan,
      jml_non_pe: this.jml_non_pe,
      keterangan: this.keterangan,
      is_approx: this.is_approx
    };
  }
}
