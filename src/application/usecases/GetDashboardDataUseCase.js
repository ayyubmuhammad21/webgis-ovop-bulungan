import { KORIDOR_LIST, KORIDOR_COLORS } from '../../domain/entities/DesaPotensi';

export class GetDashboardDataUseCase {
  execute(desaList = [], umkmList = []) {
    const kecamatanSet = new Set(desaList.map((d) => d.kecamatan).filter(Boolean));
    const totalPotensi = desaList.reduce((acc, d) => acc + d.getPotensiArray().length, 0);

    const koridorSummary = KORIDOR_LIST.map((name) => {
      const items = desaList.filter((d) => d.koridor === name);
      const topPotensi = this._topFrequencies(items.flatMap((d) => d.getPotensiArray()), 2);
      return {
        name,
        color: KORIDOR_COLORS[name],
        desaCount: items.length,
        highlights: topPotensi.map((t) => t.label)
      };
    });

    const featuredDesa = desaList.slice(0, 6);
    const featuredUmkm = umkmList.slice(0, 6);

    const statsByKecamatan = [...kecamatanSet]
      .sort()
      .map((kec) => ({
        label: kec,
        desaCount: desaList.filter((d) => d.kecamatan === kec).length,
        umkmCount: umkmList.filter((u) => u.kecamatan === kec).length
      }))
      .sort((a, b) => b.desaCount - a.desaCount);

    const topCommodities = this._topFrequencies(
      desaList.flatMap((d) => d.getPotensiArray()),
      null
    );

    return {
      metrics: {
        totalDesa: desaList.length,
        totalKecamatan: kecamatanSet.size,
        totalUmkm: umkmList.length,
        totalPotensi
      },
      koridorSummary,
      featuredDesa,
      featuredUmkm,
      statsByKecamatan,
      topCommodities
    };
  }

  _topFrequencies(items, limit = null) {
    const map = new Map();
    items.forEach((raw) => {
      const key = raw.trim().toLowerCase();
      if (!key) return;
      const existing = map.get(key) || { label: raw.trim(), count: 0 };
      existing.count += 1;
      map.set(key, existing);
    });
    const sorted = [...map.values()].sort((a, b) => b.count - a.count);
    return typeof limit === 'number' ? sorted.slice(0, limit) : sorted;
  }
}
