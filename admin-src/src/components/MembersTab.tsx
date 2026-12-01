import React, { useState, useEffect, useMemo } from 'react';
import {
  Users,
  Mail,
  Globe,
  Clock,
  UserCheck,
  RefreshCw,
  Activity,
  Calendar,
  TrendingUp,
  Search,
  Smartphone,
} from 'lucide-react';
import { TimeSeriesChart, DistributionCard, ChartPoint } from './AnalyticsCharts';

type ChartPeriod = 'daily' | 'weekly' | 'monthly';

export const MembersTab: React.FC<{ token: string; apiUrl: string }> = ({ token, apiUrl }) => {
  const [summary, setSummary] = useState<any>(null);
  const [members, setMembers] = useState<any[]>([]);
  const [totalMembersInQuery, setTotalMembersInQuery] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [chartPeriod, setChartPeriod] = useState<ChartPeriod>('daily');
  const [autoRefresh, setAutoRefresh] = useState<boolean>(true);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<string>('');

  const baseUrl = apiUrl.replace('/api/config', '');

  const fetchMembers = async (silent = false, query = searchQuery) => {
    if (!silent) setLoading(true);
    try {
      const [summaryRes, listRes] = await Promise.all([
        fetch(`${baseUrl}/api/admin/members/summary`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch(`${baseUrl}/api/admin/members?limit=25&q=${encodeURIComponent(query.trim())}`, {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);

      if (summaryRes.ok) {
        setSummary(await summaryRes.json());
      }
      if (listRes.ok) {
        const listData = await listRes.json();
        setMembers(listData.items || []);
        setTotalMembersInQuery(listData.total || 0);
      }
      setLastUpdated(new Date().toLocaleTimeString('tr-TR'));
    } catch (e) {
      console.error(e);
    }
    if (!silent) setLoading(false);
  };

  useEffect(() => {
    fetchMembers(false, searchQuery);
  }, [token, apiUrl]);

  useEffect(() => {
    if (!autoRefresh) return;
    const id = setInterval(() => {
      fetchMembers(true, searchQuery);
    }, 30000);
    return () => clearInterval(id);
  }, [autoRefresh, searchQuery, token, apiUrl]);

  const chartData: ChartPoint[] = useMemo(() => {
    if (!summary) return [];
    if (chartPeriod === 'daily') {
      return (summary.daily || []).map((d: any) => ({
        label: String(d.date || '').slice(5),
        subLabel: d.date,
        activeValue: Math.max(d.activeDevices || 0, d.activeMembers || 0),
        newValue: d.newMembers ?? d.count ?? 0,
      }));
    }
    if (chartPeriod === 'weekly') {
      return (summary.weekly || []).map((w: any) => ({
        label: w.label,
        subLabel: `${w.label} haftası`,
        activeValue: w.activeDevices || 0,
        newValue: w.newMembers || 0,
      }));
    }
    return (summary.monthly || []).map((m: any) => ({
      label: m.label,
      subLabel: m.month,
      activeValue: m.activeDevices || 0,
      newValue: m.newMembers || 0,
    }));
  }, [summary, chartPeriod]);

  if (loading && !summary) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', color: 'var(--gold)' }}>
        <RefreshCw size={24} className="animate-spin" />
        <span style={{ marginLeft: 8 }}>Analitik veriler yükleniyor...</span>
      </div>
    );
  }

  return (
    <div className="fade-in" style={{ paddingBottom: '40px' }}>
      <div className="header" style={{ flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Users size={26} color="var(--gold)" />
            <span>Kullanıcı Analitiği ve Üyeler</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', marginTop: 4 }}>
            Anlık aktiflik, günlük / haftalık / aylık giriş trendleri ve kayıtlı üye yönetimi.
            {lastUpdated && <span style={{ marginLeft: 8, color: 'var(--gold-bright)' }}>Son: {lastUpdated}</span>}
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button
            className="btn-outline"
            onClick={() => setAutoRefresh((v) => !v)}
            style={{
              fontSize: '0.8rem',
              padding: '8px 12px',
              borderColor: autoRefresh ? 'rgba(16,185,129,0.5)' : undefined,
              color: autoRefresh ? '#6EE7B7' : undefined,
            }}
          >
            <Activity size={15} />
            <span>{autoRefresh ? 'Canlı İzleme Açık (30sn)' : 'Canlı İzleme Kapalı'}</span>
          </button>
          <button className="btn" onClick={() => fetchMembers(false, searchQuery)}>
            <RefreshCw size={16} /> Yenile
          </button>
        </div>
      </div>

      {summary && (
        <>
          {/* Ana KPI Kartları */}
          <div className="stats-grid" style={{ marginBottom: '20px' }}>
            <div className="stat-card" style={{ borderColor: 'rgba(16,185,129,0.45)' }}>
              <div className="stat-title">
                <span>Anlık Aktif (5 dk)</span>
                <Activity size={18} color="#10B981" />
              </div>
              <div className="stat-value" style={{ color: '#34D399' }}>
                {summary.liveNow ?? 0}
              </div>
              <div className="stat-subtitle">
                Son 15 dk: <strong>{summary.live15m ?? 0}</strong> aktif cihaz
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-title">
                <span>Günlük Giriş (DAU)</span>
                <UserCheck size={18} color="var(--accent)" />
              </div>
              <div className="stat-value" style={{ color: '#60A5FA' }}>
                {summary.dau ?? summary.activeToday ?? 0}
              </div>
              <div className="stat-subtitle">
                Bugün üye girişi: <strong>{summary.activeToday || 0}</strong> • Yeni: <strong>+{summary.today || 0}</strong>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-title">
                <span>Haftalık (WAU)</span>
                <TrendingUp size={18} color="var(--gold-bright)" />
              </div>
              <div className="stat-value">{summary.wau ?? summary.active7 ?? 0}</div>
              <div className="stat-subtitle">
                Üye girişi: <strong>{summary.active7 || 0}</strong> • Yeni: <strong>+{summary.last7 || 0}</strong>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-title">
                <span>Aylık (MAU)</span>
                <Calendar size={18} color="var(--gold)" />
              </div>
              <div className="stat-value">{summary.mau ?? summary.active30 ?? 0}</div>
              <div className="stat-subtitle">
                Üye girişi: <strong>{summary.active30 || 0}</strong> • Yeni: <strong>+{summary.last30 || 0}</strong>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-title">
                <span>Toplam Kullanıcı</span>
                <Users size={18} color="var(--gold)" />
              </div>
              <div className="stat-value" style={{ color: 'var(--gold-bright)' }}>
                {summary.total || 0}
              </div>
              <div className="stat-subtitle">
                Toplam benzersiz cihaz: <strong>{summary.installsTotal || 0}</strong>
              </div>
            </div>
          </div>

          {/* Dönem Seçici + Zaman Serisi Grafiği */}
          <div style={{ display: 'flex', gap: '8px', marginBottom: '12px', flexWrap: 'wrap' }}>
            {(
              [
                ['daily', 'Günlük (Son 30 Gün)'],
                ['weekly', 'Haftalık (Son 12 Hafta)'],
                ['monthly', 'Aylık (Son 12 Ay)'],
              ] as Array<[ChartPeriod, string]>
            ).map(([key, label]) => (
              <button
                key={key}
                onClick={() => setChartPeriod(key)}
                className={chartPeriod === key ? 'btn' : 'btn-outline'}
                style={{ fontSize: '0.82rem', padding: '7px 14px' }}
              >
                {label}
              </button>
            ))}
          </div>

          <div style={{ marginBottom: '20px' }}>
            <TimeSeriesChart
              title={
                chartPeriod === 'daily'
                  ? 'Günlük Kullanıcı Girişi ve Yeni Kayıtlar'
                  : chartPeriod === 'weekly'
                  ? 'Haftalık Kullanıcı Aktivitesi ve Yeni Kayıtlar'
                  : 'Aylık Kullanıcı Büyümesi'
              }
              subtitle="Çizgi: aktif cihaz/giriş • Altın çubuk: yeni Google üye kaydı (üzerine gelerek detayları görün)"
              data={chartData}
              activeLabel="Aktif Giriş / Cihaz"
              newLabel="Yeni Üye"
            />
          </div>

          {/* Ülke, Dil ve Uygulama Sürümü Dağılımı */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '16px',
              marginBottom: '20px',
            }}
          >
            <DistributionCard
              title="Ülke Dağılımı"
              items={summary.countries || []}
              formatter={(k) => k.toUpperCase()}
            />
            <DistributionCard
              title="Uygulama Dili"
              items={summary.languages || []}
              formatter={(k) => k.toUpperCase()}
            />
            <DistributionCard
              title="Uygulama Sürümleri"
              items={summary.appVersions || []}
              formatter={(k) => `v${k}`}
            />
          </div>
        </>
      )}

      {/* Üye Listesi ve Arama */}
      <div className="control-panel">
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
          <span>
            <Users size={20} /> Kayıtlı Üyeler ({totalMembersInQuery})
          </span>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              fetchMembers(false, searchQuery);
            }}
            style={{ display: 'flex', gap: '8px', alignItems: 'center' }}
          >
            <div style={{ position: 'relative' }}>
              <Search
                size={14}
                color="var(--text-muted)"
                style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)' }}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="İsim veya e-posta ara..."
                style={{
                  background: 'rgba(0,0,0,0.28)',
                  border: '1px solid var(--border)',
                  borderRadius: '10px',
                  color: '#fff',
                  padding: '7px 12px 7px 30px',
                  fontSize: '0.82rem',
                  outline: 'none',
                }}
              />
            </div>
            <button type="submit" className="btn-outline" style={{ fontSize: '0.8rem', padding: '7px 12px' }}>
              Ara
            </button>
          </form>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {members.length === 0 ? (
            <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', padding: '12px 0' }}>
              Eşleşen üye bulunamadı.
            </div>
          ) : (
            members.map((m) => (
              <div className="service-row" key={m.id}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flex: 1, minWidth: 0 }}>
                  {m.picture ? (
                    <img
                      src={m.picture}
                      alt={m.name}
                      style={{
                        width: '42px',
                        height: '42px',
                        borderRadius: '50%',
                        border: '1px solid var(--border)',
                        objectFit: 'cover',
                      }}
                    />
                  ) : (
                    <div
                      style={{
                        width: '42px',
                        height: '42px',
                        borderRadius: '50%',
                        background: 'rgba(255,255,255,0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Users size={20} color="var(--text-muted)" />
                    </div>
                  )}
                  <div className="service-info" style={{ flex: 1 }}>
                    <div className="service-name">{m.name || 'İsimsiz Kullanıcı'}</div>
                    <div className="service-url" style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Mail size={12} /> {m.email}
                      </span>
                      <span style={{ color: 'var(--gold)' }}>•</span>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Globe size={12} /> {(m.language || 'tr').toUpperCase()} {m.country ? `(${m.country})` : ''}
                      </span>
                      {m.app_version && (
                        <>
                          <span style={{ color: 'var(--gold)' }}>•</span>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                            <Smartphone size={12} /> v{m.app_version}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="service-status" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
                  <span className="status-badge" style={{ padding: '4px 10px', fontSize: '0.75rem' }}>
                    Giriş: {m.login_count || 1} kez
                  </span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    Son giriş: {new Date((m.last_login_at || m.created_at) * 1000).toLocaleString('tr-TR')}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
