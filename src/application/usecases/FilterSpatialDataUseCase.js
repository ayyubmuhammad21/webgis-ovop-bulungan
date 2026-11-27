export class FilterSpatialDataUseCase {
  execute(desaList = [], umkmList = [], filters = {}) {
    const query = (filters.search || '').trim().toLowerCase();
    const kecamatan = filters.kecamatan || '';
    const koridor = filters.koridor || '';
    const jenis = filters.jenis || '';

    const filteredDesa = desaList.filter((d) => {
      if (kecamatan && d.kecamatan !== kecamatan) return false;
      if (koridor && d.koridor !== koridor) return false;
      if (jenis === 'segar' && d.jml_segar <= 0) return false;
      if (jenis === 'olahan' && d.jml_olahan <= 0) return false;
      if (jenis === 'non_pertanian' && d.jml_non_pe <= 0) return false;

      if (query) {
        const haystack = [
          d.desa_kelur,
          d.kecamatan,
          d.koridor,
          ...d.getPotensiArray()
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    const filteredUmkm = umkmList.filter((u) => {
      if (kecamatan && u.kecamatan !== kecamatan) return false;
      if (query) {
        const haystack = [u.nama_usaha, u.produk_ung, u.desa_kelur, u.kecamatan, u.alamat]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    return { filteredDesa, filteredUmkm };
  }
}
