import { sanitizeText, isValidCoordinate } from '../../shared/security/sanitizer';

export class UmkmLocation {
  constructor(raw = {}) {
    this.id = raw.id || null;
    this.kecamatan = sanitizeText(raw.kecamatan, 100);
    this.desa_kelur = sanitizeText(raw.desa_kelur, 120);
    this.nama_usaha = sanitizeText(raw.nama_usaha, 150);
    this.produk_ung = sanitizeText(raw.produk_ung, 150);
    this.alamat = sanitizeText(raw.alamat, 250);
    this.latitude = Number(raw.latitude) || 0;
    this.longitude = Number(raw.longitude) || 0;
  }

  validate() {
    const errors = [];
    if (!this.nama_usaha) errors.push('Nama usaha UMKM wajib diisi.');
    if (!this.produk_ung) errors.push('Produk unggulan UMKM wajib diisi.');
    if (!this.kecamatan) errors.push('Kecamatan wajib diisi.');
    if (!isValidCoordinate(this.latitude, this.longitude)) {
      errors.push('Koordinat UMKM tidak valid.');
    }
    return { valid: errors.length === 0, errors };
  }

  toPersistencePayload() {
    return {
      kecamatan: this.kecamatan,
      desa_kelur: this.desa_kelur,
      nama_usaha: this.nama_usaha,
      produk_ung: this.produk_ung,
      alamat: this.alamat,
      latitude: this.latitude,
      longitude: this.longitude
    };
  }
}
