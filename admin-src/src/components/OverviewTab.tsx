import React, { useState, useEffect, useMemo } from 'react';
import {
  Image,
  Megaphone,
  Activity,
  Users,
  Zap,
  RefreshCw,
  Server,
  CheckCircle2,
  XCircle,
  Globe,
  Sparkles,
} from 'lucide-react';
import { AppConfig, TabKey, Wallpaper } from '../types';
import { TimeSeriesChart, ChartPoint } from './AnalyticsCharts';

interface OverviewTabProps {
  config: AppConfig;
  wallpapers: Wallpaper[];
  onNavigate: (tab: TabKey) => void;
  token?: string;
  apiUrl?: string;
}

interface ServiceCheck {
  name: string;
  url: string;
  status: 'checking' | 'ok' | 'error';
  statusCode?: number;
  duration?: number;
  error?: string;
  detail?: string;
}

type ChartPeriod = 'daily' | 'weekly' | 'monthly';

export const OverviewTab: React.FC<OverviewTabProps> = ({
  config,
  wallpapers,
  onNavigate,
  token,
  apiUrl,
}) => {
  const [isChecking, setIsChecking] = useState<boolean>(false);
  const [lastCheckTime, setLastCheckTime] = useState<string>(() =>
    new Date().toLocaleTimeString('tr-TR')
  );
  const [userSummary, setUserSummary] = useState<any>(null);
  const [chartPeriod, setChartPeriod] = useState<ChartPeriod>('daily');
  const [seoGeo, setSeoGeo] = useState<any>(null);
  const [isAuditingSeo, setIsAuditingSeo] = useState<boolean>(false);

  const [services, setServices] = useState<ServiceCheck[]>([
    { name: 'Namaz Vakitleri API', url: config.prayerApiUrl || 'https://api.aladhan.com/', status: 'checking' },
    { name: "Kur'an-ı Kerim API", url: config.quranApiUrl || 'https://api.quran.com/api/v4/', status: 'checking' },
    { name: 'Merkezi Bulut API', url: config.serverApiUrl || '/api/config', status: 'checking' },
  ]);

  const baseUrl = (apiUrl || 'https://muminpusulasi.keskindev.com/api/config').replace('/api/config', '');

  const fetchUserSummary = async () => {
    if (!token) return;
    try {
      const r = await fetch(`${baseUrl}/api/admin/members/summary`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (r.ok) setUserSummary(await r.json());
    } catch (_) {}
  };

  const runSeoGeoAudit = async () => {
    if (!token) return;
    setIsAuditingSeo(true);
    try {
      const r = await fetch(`${baseUrl}/api/admin/seo-geo`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (r.ok) setSeoGeo(await r.json());
    } catch (_) {}
    setIsAuditingSeo(false);
  };

  const runDiagnostics = async () => {
    setIsChecking(true);
    const updatedServices: ServiceCheck[] = [];

    const prayerBase = (config.prayerApiUrl || 'https://api.aladhan.com/').replace(/\/$/, '');
    const pStart = Date.now();
    try {
      const pRes = await fetch(`${prayerBase}/v1/timingsByCity?city=Istanbul&country=Turkey&method=13`);
      const pDur = Date.now() - pStart;
      if (pRes.ok) {
        const pData = await pRes.json();
        updatedServices.push({
          name: 'Namaz Vakitleri API',
          url: prayerBase,
          status: 'ok',
          statusCode: pRes.status,
          duration: pDur,
          detail: `200 OK (${pData?.data?.date?.readable || 'Vakitler Alındı'})`,
        });
      } else {
        updatedServices.push({
          name: 'Namaz Vakitleri API',
          url: prayerBase,
          status: 'error',
          statusCode: pRes.status,
          duration: pDur,
          error: `HTTP ${pRes.status}`,
        });
      }
    } catch (e: any) {
      updatedServices.push({
        name: 'Namaz Vakitleri API',
        url: prayerBase,
        status: 'error',
        duration: Date.now() - pStart,
        error: e.message || 'Ağ Hatası',
      });
    }

    const quranBase = (config.quranApiUrl || 'https://api.quran.com/api/v4/').replace(/\/$/, '');
    const qStart = Date.now();
    try {
      const qRes = await fetch(`${quranBase}/chapters`);
      const qDur = Date.now() - qStart;
      if (qRes.ok) {
        const qData = await qRes.json();
        updatedServices.push({
          name: "Kur'an-ı Kerim API",
          url: quranBase,
          status: 'ok',
          statusCode: qRes.status,
          duration: qDur,
          detail: `200 OK (${qData?.chapters?.length || 114} Sure)`,
        });
      } else {
        updatedServices.push({
          name: "Kur'an-ı Kerim API",
          url: quranBase,
          status: 'error',
          statusCode: qRes.status,
          duration: qDur,
          error: `HTTP ${qRes.status}`,
        });
      }
    } catch (e: any) {
      updatedServices.push({
        name: "Kur'an-ı Kerim API",
        url: quranBase,
        status: 'error',
        duration: Date.now() - qStart,
        error: e.message || 'Ağ Hatası',
      });
    }

    const serverUrl = (config.serverApiUrl || '').trim() || '/api/config';
    const sStart = Date.now();
    try {
      const sRes = await fetch(serverUrl);
      const sDur = Date.now() - sStart;
      if (sRes.ok) {
        const sData = await sRes.json();
        updatedServices.push({
          name: 'Merkezi Yapılandırma API',
          url: serverUrl,
          status: 'ok',
          statusCode: sRes.status,
          duration: sDur,
          detail: `200 OK (${sData.customWallpapers?.length || 0} Duvar Kağıdı)`,
        });
      } else {
        updatedServices.push({
          name: 'Merkezi Yapılandırma API',
          url: serverUrl,
          status: 'error',
          statusCode: sRes.status,
          duration: sDur,
          error: `HTTP ${sRes.status}`,
        });
      }
    } catch (e: any) {
      updatedServices.push({
        name: 'Merkezi Yapılandırma API',
        url: serverUrl,
        status: 'error',
        duration: Date.now() - sStart,
        error: e.message || 'Bağlantı Hatası',
      });
    }

    setServices(updatedServices);
    setLastCheckTime(new Date().toLocaleTimeString('tr-TR'));
    setIsChecking(false);
  };

  useEffect(() => {
    runDiagnostics();
  }, [config.prayerApiUrl, config.quranApiUrl, config.serverApiUrl]);

  useEffect(() => {
    if (!token) return;
    fetchUserSummary();
    runSeoGeoAudit();
    const id = setInterval(fetchUserSummary, 30000);
    return () => clearInterval(id);
  }, [token, apiUrl]);

  const chartData: ChartPoint[] = useMemo(() => {
    if (!userSummary) return [];
    if (chartPeriod === 'daily') {
      return (userSummary.daily || []).map((d: any) => ({
        label: String(d.date || '').slice(5),
        subLabel: d.date,
        activeValue: Math.max(d.activeDevices || 0, d.activeMembers || 0),
        newValue: d.newMembers ?? d.count ?? 0,
      }));
    }
    if (chartPeriod === 'weekly') {
      return (userSummary.weekly || []).map((w: any) => ({
        label: w.label,
        subLabel: `${w.label} haftası`,
        activeValue: w.activeDevices || 0,
        newValue: w.newMembers || 0,
      }));
    }
    return (userSummary.monthly || []).map((m: any) => ({
      label: m.label,
      subLabel: m.month,
      activeValue: m.activeDevices || 0,
      newValue: m.newMembers || 0,
    }));
  }, [userSummary, chartPeriod]);

  const okCount = services.filter((s) => s.status === 'ok').length;

  return (
    <div style={{ paddingBottom: '36px' }}>
      {/* 1. ÜST ÖZET KARTLARI */}
      <div className="stats-grid" style={{ marginBottom: '20px' }}>
        <div
          className="stat-card"
          onClick={() => onNavigate('members')}
          style={{ cursor: 'pointer', borderColor: 'rgba(16,185,129,0.4)' }}
        >
          <div className="stat-title">
            <span>Anlık Aktif (5 dk)</span>
            <Activity size={18} color="#10B981" />
          </div>
          <div className="stat-value" style={{ color: '#34D399' }}>
            {userSummary ? userSummary.liveNow ?? 0 : '—'}
          </div>
          <div className="stat-subtitle">
            Son 15 dk: <strong>{userSummary?.live15m ?? 0}</strong> aktif cihaz
          </div>
        </div>

        <div className="stat-card" onClick={() => onNavigate('members')} style={{ cursor: 'pointer' }}>
          <div className="stat-title">
            <span>Günlük / Haftalık / Aylık</span>
            <Users size={18} color="#60A5FA" />
          </div>
          <div className="stat-value" style={{ color: '#60A5FA' }}>
            {userSummary ? userSummary.dau ?? userSummary.activeToday ?? 0 : '—'}
          </div>
          <div className="stat-subtitle">
            Haftalık: <strong>{userSummary?.wau ?? 0}</strong> • Aylık: <strong>{userSummary?.mau ?? 0}</strong>
          </div>
        </div>

        <div className="stat-card" onClick={() => onNavigate('members')} style={{ cursor: 'pointer' }}>
          <div className="stat-title">
            <span>Toplam Kullanıcı</span>
            <Users size={18} color="#D4AF37" />
          </div>
          <div className="stat-value" style={{ color: '#F5D77F' }}>
            {userSummary ? userSummary.total ?? 0 : '—'}
          </div>
          <div className="stat-subtitle">
            Toplam cihaz: <strong>{userSummary?.installsTotal ?? 0}</strong>
          </div>
        </div>

        <div className="stat-card" style={{ borderColor: 'rgba(212,175,55,0.35)' }}>
          <div className="stat-title">
            <span>Canlı SEO / GEO Skoru</span>
            <Globe size={18} color="#D4AF37" />
          </div>
          <div className="stat-value" style={{ fontSize: '1.75rem', color: '#F5D77F' }}>
            {seoGeo ? `${seoGeo.seoScore} / ${seoGeo.geoScore}` : '…'}
          </div>
          <div className="stat-subtitle">
            {seoGeo
              ? `${seoGeo.sitemapUrls} URL • ${seoGeo.homeLatencyMs} ms`
              : 'Canlı site taranıyor...'}
          </div>
        </div>
      </div>

      {/* 2. İLK SIRADA: GRAFİK */}
      <div style={{ marginBottom: '20px' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '10px',
            marginBottom: '10px',
          }}
        >
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {(
              [
                ['daily', 'Günlük (30 Gün)'],
                ['weekly', 'Haftalık (12 Hafta)'],
                ['monthly', 'Aylık (12 Ay)'],
              ] as Array<[ChartPeriod, string]>
            ).map(([key, label]) => (
              <button
                key={key}
                onClick={() => setChartPeriod(key)}
                className={chartPeriod === key ? 'btn' : 'btn-outline'}
                style={{ fontSize: '0.8rem', padding: '7px 14px' }}
              >
                {label}
              </button>
            ))}
          </div>

          <button
            className="btn-outline"
            onClick={() => onNavigate('members')}
            style={{ fontSize: '0.8rem', padding: '7px 12px' }}
          >
            Detaylı Üye Analizi →
          </button>
        </div>

        <TimeSeriesChart
          title={
            chartPeriod === 'daily'
              ? 'Günlük Kullanıcı Girişi ve Yeni Kayıtlar'
              : chartPeriod === 'weekly'
              ? 'Haftalık Kullanıcı Aktivitesi ve Yeni Kayıtlar'
              : 'Aylık Kullanıcı Büyümesi'
          }
          subtitle="Yeşil çizgi: aktif giriş/cihaz • Altın çubuk: yeni üye (30 saniyede bir otomatik güncellenir)"
          data={chartData}
          activeLabel="Aktif Giriş / Cihaz"
          newLabel="Yeni Üye"
        />
      </div>

      {/* 3. CANLI SEO & GEO DENETİM PANELİ */}
      <div className="control-panel" style={{ marginBottom: '20px' }}>
        <div
          className="panel-title"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <Sparkles size={19} color="#D4AF37" />
            <span>Canlı SEO & GEO Skorları (muminpusulasi.keskindev.com)</span>
          </span>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {seoGeo?.checkedAt && (
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                Son ölçüm: {new Date(seoGeo.checkedAt).toLocaleTimeString('tr-TR')}
              </span>
            )}
            <button
              className="btn-outline"
              onClick={runSeoGeoAudit}
              disabled={isAuditingSeo}
              style={{ fontSize: '0.78rem', padding: '6px 12px' }}
            >
              <RefreshCw size={14} className={isAuditingSeo ? 'animate-spin' : ''} />
              <span>{isAuditingSeo ? 'Ölçülüyor...' : 'Canlı Ölç'}</span>
            </button>
          </div>
        </div>

        {seoGeo ? (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
              gap: '16px',
            }}
          >
            {/* SEO Sütunu */}
            <div
              style={{
                background: 'rgba(0,0,0,0.2)',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: '14px',
                padding: '16px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Arama Motoru Optimizasyonu</div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#fff' }}>SEO Skoru</div>
                </div>
                <div
                  style={{
                    fontSize: '1.5rem',
                    fontWeight: 800,
                    color: seoGeo.seoScore >= 85 ? '#34D399' : seoGeo.seoScore >= 65 ? '#F5D77F' : '#F87171',
                  }}
                >
                  {seoGeo.seoScore}/100
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {(seoGeo.seoChecks || []).map((c: any) => (
                  <div
                    key={c.key}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      fontSize: '0.8rem',
                      gap: '8px',
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#E5ECE8' }}>
                      {c.ok ? (
                        <CheckCircle2 size={14} color="#10B981" />
                      ) : (
                        <XCircle size={14} color="#F59E0B" />
                      )}
                      <span>{c.label}</span>
                    </span>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', textAlign: 'right' }}>
                      {c.detail} ({c.score}/{c.maxScore})
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* GEO Sütunu */}
            <div
              style={{
                background: 'rgba(0,0,0,0.2)',
                border: '1px solid rgba(212,175,55,0.18)',
                borderRadius: '14px',
                padding: '16px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Yapay Zekâ Arama Hazırlığı</div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 700, color: '#fff' }}>GEO Skoru</div>
                </div>
                <div
                  style={{
                    fontSize: '1.5rem',
                    fontWeight: 800,
                    color: seoGeo.geoScore >= 85 ? '#34D399' : seoGeo.geoScore >= 65 ? '#F5D77F' : '#F87171',
                  }}
                >
                  {seoGeo.geoScore}/100
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {(seoGeo.geoChecks || []).map((c: any) => (
                  <div
                    key={c.key}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      fontSize: '0.8rem',
                      gap: '8px',
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#E5ECE8' }}>
                      {c.ok ? (
                        <CheckCircle2 size={14} color="#10B981" />
                      ) : (
                        <XCircle size={14} color="#F59E0B" />
                      )}
                      <span>{c.label}</span>
                    </span>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem', textAlign: 'right' }}>
                      {c.detail} ({c.score}/{c.maxScore})
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            Canlı SEO & GEO ölçümleri alınıyor...
          </div>
        )}
      </div>

      {/* 4. SİSTEM SAĞLIĞI VE HIZLI İŞLEMLER */}
      <div className="control-panel" style={{ marginBottom: '20px' }}>
        <div
          className="panel-title"
          style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}
        >
          <span>
            <Server size={18} /> Servis Sağlık Durumu ({okCount}/{services.length}) • {wallpapers.length} Duvar Kağıdı • AdMob:{' '}
            {config.adsEnabled ? 'Aktif' : 'Kapalı'}
          </span>
          <button
            className="btn-outline"
            onClick={runDiagnostics}
            disabled={isChecking}
            style={{ fontSize: '0.78rem', padding: '6px 12px' }}
          >
            <RefreshCw size={13} className={isChecking ? 'animate-spin' : ''} />
            <span>{isChecking ? 'Taranıyor...' : `Yeniden Test (${lastCheckTime})`}</span>
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {services.map((srv, idx) => (
            <div key={idx} className="service-row">
              <div className="service-info">
                <div className="service-name">{srv.name}</div>
                <div className="service-url">{srv.url}</div>
              </div>

              <div className="service-status">
                {srv.status === 'checking' && (
                  <span style={{ fontSize: '0.82rem', color: '#F59E0B' }}>Test Ediliyor...</span>
                )}
                {srv.status === 'ok' && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#10B981' }}>
                    <CheckCircle2 size={16} />
                    <span style={{ fontSize: '0.82rem', fontWeight: 600 }}>{srv.duration} ms</span>
                    <span style={{ fontSize: '0.75rem', opacity: 0.8 }}>({srv.detail})</span>
                  </div>
                )}
                {srv.status === 'error' && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#EF4444' }}>
                    <XCircle size={16} />
                    <span style={{ fontSize: '0.82rem', fontWeight: 600 }}>{srv.error}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="control-panel">
        <div className="panel-title">
          <span><Zap size={18} /> Hızlı İşlemler</span>
        </div>
        <div className="quick-actions">
          <button className="btn" onClick={() => onNavigate('wallpapers')}>
            <Image size={16} /> Duvar Kağıtları ({wallpapers.length})
          </button>
          <button className="btn-outline" onClick={() => onNavigate('apis')}>
            <Activity size={16} /> API Bağlantıları
          </button>
          <button className="btn-outline" onClick={() => onNavigate('ads')}>
            <Megaphone size={16} /> Reklam Ayarları
          </button>
        </div>
      </div>
    </div>
  );
};
