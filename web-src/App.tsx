import { Layout } from './components/Layout';
import { RouterProvider, useRoute } from './components/RouterContext';
import { HomePage } from './pages/HomePage';
import { NamazVakitleriHubPage } from './pages/NamazVakitleriHubPage';
import { CityPrayerPage } from './pages/CityPrayerPage';
import { ZikirmatikPage } from './pages/ZikirmatikPage';
import { DiniGunlerPage } from './pages/DiniGunlerPage';
import { EsmaulHusnaPage } from './pages/EsmaulHusnaPage';
import { KibleAcilariPage } from './pages/KibleAcilariPage';
import { KazaHesaplamaPage } from './pages/KazaHesaplamaPage';
import { DozeModePage } from './pages/DozeModePage';
import { WidgetsPage } from './pages/WidgetsPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';

function RouteSwitch() {
  const { path } = useRoute();

  if (path === '/namaz-vakitleri') return <NamazVakitleriHubPage />;
  if (path.startsWith('/namaz-vakitleri/')) {
    const slug = path.slice('/namaz-vakitleri/'.length).replace(/\/+$/, '');
    return <CityPrayerPage slug={slug} />;
  }
  if (path === '/zikirmatik') return <ZikirmatikPage />;
  if (path === '/dini-gunler') return <DiniGunlerPage />;
  if (path === '/esmaul-husna') return <EsmaulHusnaPage />;
  if (path === '/kible-acilari') return <KibleAcilariPage />;
  if (path === '/kaza-namazi-hesaplama') return <KazaHesaplamaPage />;
  if (path === '/ezan-alarmi-doze-mode') return <DozeModePage />;
  if (path === '/android-namaz-widgetlari') return <WidgetsPage />;
  if (path === '/privacy') return <PrivacyPage />;
  if (path === '/kullanim-sartlari') return <TermsPage />;

  return <HomePage />;
}

export function App({ initialPath = '/' }: { initialPath?: string }) {
  return (
    <RouterProvider initialPath={initialPath}>
      <Layout>
        <RouteSwitch />
      </Layout>
    </RouterProvider>
  );
}

