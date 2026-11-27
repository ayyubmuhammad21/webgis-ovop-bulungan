import { useEffect, useState, useMemo, useCallback } from 'react';
import { SupabaseWebGisRepository } from './infrastructure/supabase/SupabaseWebGisRepository';
import { isSupabaseConfigured } from './infrastructure/supabase/supabaseClient';
import { BoundaryLoader } from './infrastructure/geojson/BoundaryLoader';
import { GetDashboardDataUseCase } from './application/usecases/GetDashboardDataUseCase';
import { ManageFeatureUseCase } from './application/usecases/ManageFeatureUseCase';
import { Navbar } from './presentation/components/Navbar';
import { LandingPage } from './presentation/pages/LandingPage';
import { MapExplorerPage } from './presentation/pages/MapExplorerPage';
import { CatalogPage } from './presentation/pages/CatalogPage';
import { StatisticsPage } from './presentation/pages/StatisticsPage';
import { AdminLoginPage } from './presentation/pages/AdminLoginPage';
import { AdminWorkspacePage } from './presentation/pages/AdminWorkspacePage';
import './presentation/styles/app.css';

const repository = new SupabaseWebGisRepository();
const dashboardUseCase = new GetDashboardDataUseCase();
const manageUseCase = new ManageFeatureUseCase(repository);

export default function App() {
  const [activeTab, setActiveTab] = useState('beranda');
  const [desaList, setDesaList] = useState([]);
  const [umkmList, setUmkmList] = useState([]);
  const [boundaryGeoJson, setBoundaryGeoJson] = useState(null);
  const [mapInitialFilter, setMapInitialFilter] = useState({});
  const [adminUser, setAdminUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadAllData = useCallback(async () => {
    try {
      const [desa, umkm] = await Promise.all([
        repository.getAllDesa(),
        repository.getAllUmkm()
      ]);
      setDesaList(desa);
      setUmkmList(umkm);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAllData();
    //BoundaryLoader.loadFromUrl().then(setBoundaryGeoJson);
    BoundaryLoader.loadBoundary().then(setBoundaryGeoJson);
    repository.getAdminSession().then(setAdminUser);
  }, [loadAllData]);

  const summary = useMemo(
    () => dashboardUseCase.execute(desaList, umkmList),
    [desaList, umkmList]
  );

  const handleLogin = async (email, password) => {
    const user = await repository.signInAdmin(email, password);
    setAdminUser(user);
    setActiveTab('admin');
  };

  const handleLogout = async () => {
    await repository.signOutAdmin();
    setAdminUser(null);
    setActiveTab('beranda');
  };

  return (
    <div className="app-shell">
      <Navbar
        activeTab={activeTab}
        onChangeTab={setActiveTab}
        adminUser={adminUser}
        onLogout={handleLogout}
      />

      {loading ? (
        <div className="login-center">
          <p style={{ color: 'var(--muted)' }}>Memuat data WebGIS Kabupaten Bulungan...</p>
        </div>
      ) : (
        <>
          {activeTab === 'beranda' && (
            <LandingPage
              summary={summary}
              onNavigateToMap={(filter) => {
                setMapInitialFilter(filter);
                setActiveTab('peta');
              }}
              onSelectKoridor={(koridor) => {
                setMapInitialFilter({ koridor });
                setActiveTab('peta');
              }}
            />
          )}

          {activeTab === 'peta' && (
            <MapExplorerPage
              desaList={desaList}
              umkmList={umkmList}
              boundaryGeoJson={boundaryGeoJson}
              initialFilter={mapInitialFilter}
            />
          )}

          {activeTab === 'produk' && (
            <CatalogPage desaList={desaList} umkmList={umkmList} />
          )}

          {activeTab === 'statistik' && (
            <StatisticsPage summary={summary} />
          )}

          {activeTab === 'admin' && (
            adminUser ? (
              <AdminWorkspacePage
                desaList={desaList}
                umkmList={umkmList}
                boundaryGeoJson={boundaryGeoJson}
                onUpdateBoundary={setBoundaryGeoJson}
                manageUseCase={manageUseCase}
                onDataChanged={loadAllData}
              />
            ) : (
              <AdminLoginPage
                onLogin={handleLogin}
                isSupabaseConfigured={isSupabaseConfigured}
              />
            )
          )}
        </>
      )}
    </div>
  );
}
