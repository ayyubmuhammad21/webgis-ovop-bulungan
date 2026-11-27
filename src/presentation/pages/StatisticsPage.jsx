export function StatisticsPage({ summary }) {
  const maxKec = Math.max(1, ...summary.statsByKecamatan.map((s) => s.desaCount));
  const maxCom = Math.max(1, ...summary.topCommodities.map((c) => c.count));

  return (
    <main className="container-flex">
      <h2 style={{ margin: 0 }}>Statistik Potensi & Sebaran Wilayah</h2>
      <div className="workspace-split">
        <div className="side-panel">
          <strong>Jumlah Desa per Kecamatan ({summary.statsByKecamatan.length})</strong>
          <div className="scroll-list-box">
            {summary.statsByKecamatan.map((item) => (
              <div key={item.label} className="bar-row">
                <span style={{ width: 150 }}>{item.label}</span>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: `${(item.desaCount / maxKec) * 100}%` }} />
                </div>
                <strong>{item.desaCount}</strong>
              </div>
            ))}
          </div>
        </div>

        <div className="side-panel">
          <strong>Semua Komoditas / Potensi ({summary.topCommodities.length})</strong>
          <div className="scroll-list-box">
            {summary.topCommodities.map((item) => (
              <div key={item.label} className="bar-row">
                <span style={{ width: 170 }}>{item.label}</span>
                <div className="bar-track">
                  <div
                    className="bar-fill"
                    style={{ width: `${(item.count / maxCom) * 100}%`, background: 'var(--navy)' }}
                  />
                </div>
                <strong>{item.count}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}