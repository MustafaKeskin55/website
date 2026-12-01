import React, { useState } from 'react';

export interface ChartPoint {
  label: string;
  subLabel?: string;
  activeValue: number;
  newValue: number;
}

interface TimeSeriesChartProps {
  title: string;
  subtitle?: string;
  data: ChartPoint[];
  activeLabel: string;
  newLabel: string;
}

export const TimeSeriesChart: React.FC<TimeSeriesChartProps> = ({
  title,
  subtitle,
  data,
  activeLabel,
  newLabel,
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const width = 760;
  const height = 220;
  const padL = 38;
  const padR = 14;
  const padT = 18;
  const padB = 30;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;

  const maxVal = Math.max(
    4,
    ...data.map((d) => Math.max(d.activeValue, d.newValue))
  );
  const ySteps = [0, Math.round(maxVal * 0.5), maxVal];

  const stepX = data.length > 0 ? innerW / data.length : innerW;
  const barW = Math.max(4, Math.min(18, stepX * 0.42));

  const activePoints = data
    .map((d, i) => {
      const x = padL + i * stepX + stepX / 2;
      const y = padT + innerH - (d.activeValue / maxVal) * innerH;
      return `${x},${y}`;
    })
    .join(' ');

  const areaPoints =
    data.length > 0
      ? `${padL + stepX / 2},${padT + innerH} ${activePoints} ${
          padL + (data.length - 1) * stepX + stepX / 2
        },${padT + innerH}`
      : '';

  const hovered = hoveredIdx !== null ? data[hoveredIdx] : null;
  const labelStride = data.length > 16 ? 5 : data.length > 10 ? 2 : 1;

  return (
    <div className="control-panel" style={{ padding: '20px' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
          gap: '12px',
          marginBottom: '14px',
        }}
      >
        <div>
          <div className="panel-title" style={{ marginBottom: 4 }}>
            <span>{title}</span>
          </div>
          {subtitle && (
            <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              {subtitle}
            </div>
          )}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '0.78rem' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: '#6EE7B7' }}>
            <span style={{ width: 10, height: 10, borderRadius: 3, background: '#10B981', display: 'inline-block' }} />
            {activeLabel}
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--gold-bright)' }}>
            <span style={{ width: 10, height: 10, borderRadius: 3, background: '#D4AF37', display: 'inline-block' }} />
            {newLabel}
          </span>
        </div>
      </div>

      <div style={{ position: 'relative', width: '100%', overflowX: 'auto' }}>
        <svg
          viewBox={`0 0 ${width} ${height}`}
          style={{ width: '100%', minWidth: '520px', height: 'auto', display: 'block' }}
        >
          <defs>
            <linearGradient id="activeAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#10B981" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {ySteps.map((val, idx) => {
            const y = padT + innerH - (val / maxVal) * innerH;
            return (
              <g key={idx}>
                <line
                  x1={padL}
                  y1={y}
                  x2={width - padR}
                  y2={y}
                  stroke="rgba(255,255,255,0.07)"
                  strokeDasharray="3 3"
                />
                <text
                  x={padL - 8}
                  y={y + 4}
                  textAnchor="end"
                  fill="#8FA89C"
                  fontSize="10"
                >
                  {val}
                </text>
              </g>
            );
          })}

          {areaPoints && <polygon points={areaPoints} fill="url(#activeAreaGrad)" />}

          {activePoints && (
            <polyline
              fill="none"
              stroke="#10B981"
              strokeWidth="2.4"
              strokeLinejoin="round"
              strokeLinecap="round"
              points={activePoints}
            />
          )}

          {data.map((d, i) => {
            const cx = padL + i * stepX + stepX / 2;
            const barH = (d.newValue / maxVal) * innerH;
            const barY = padT + innerH - barH;
            const dotY = padT + innerH - (d.activeValue / maxVal) * innerH;
            const isHovered = hoveredIdx === i;

            return (
              <g
                key={i}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
                style={{ cursor: 'pointer' }}
              >
                <rect
                  x={padL + i * stepX}
                  y={padT}
                  width={stepX}
                  height={innerH}
                  fill={isHovered ? 'rgba(255,255,255,0.04)' : 'transparent'}
                />
                <rect
                  x={cx - barW / 2}
                  y={barY}
                  width={barW}
                  height={Math.max(barH, d.newValue > 0 ? 2 : 0)}
                  rx={3}
                  fill={isHovered ? '#F5D77F' : '#D4AF37'}
                  opacity={0.88}
                />
                <circle
                  cx={cx}
                  cy={dotY}
                  r={isHovered ? 5 : 3}
                  fill="#10B981"
                  stroke="#06110D"
                  strokeWidth="1.5"
                />
                {(i % labelStride === 0 || i === data.length - 1) && (
                  <text
                    x={cx}
                    y={height - 8}
                    textAnchor="middle"
                    fill="#9BA4A0"
                    fontSize="10"
                  >
                    {d.label}
                  </text>
                )}
              </g>
            );
          })}
        </svg>

        {hovered && hoveredIdx !== null && (
          <div
            style={{
              marginTop: '8px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '14px',
              padding: '6px 12px',
              borderRadius: '10px',
              background: 'rgba(6, 17, 13, 0.9)',
              border: '1px solid var(--border)',
              fontSize: '0.8rem',
            }}
          >
            <strong style={{ color: 'var(--gold-bright)' }}>
              {hovered.subLabel || hovered.label}
            </strong>
            <span style={{ color: '#6EE7B7' }}>
              {activeLabel}: <strong>{hovered.activeValue}</strong>
            </span>
            <span style={{ color: 'var(--gold)' }}>
              {newLabel}: <strong>{hovered.newValue}</strong>
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

interface DistributionItem {
  k: string;
  c: number;
}

export const DistributionCard: React.FC<{
  title: string;
  items: DistributionItem[];
  emptyText?: string;
  formatter?: (key: string) => string;
}> = ({ title, items, emptyText = 'Veri henüz yok', formatter }) => {
  const total = items.reduce((acc, x) => acc + (x.c || 0), 0) || 1;

  return (
    <div className="control-panel" style={{ padding: '18px' }}>
      <div className="panel-title" style={{ marginBottom: '12px', fontSize: '0.95rem' }}>
        <span>{title}</span>
      </div>
      {items.length === 0 ? (
        <div style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>{emptyText}</div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {items.map((item) => {
            const pct = Math.round(((item.c || 0) / total) * 100);
            const label = formatter ? formatter(item.k) : item.k;
            return (
              <div key={item.k}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '0.8rem',
                    marginBottom: '4px',
                  }}
                >
                  <span style={{ color: '#E5ECE8', fontWeight: 500 }}>{label}</span>
                  <span style={{ color: 'var(--text-muted)' }}>
                    <strong style={{ color: 'var(--gold-bright)' }}>{item.c}</strong> ({pct}%)
                  </span>
                </div>
                <div
                  style={{
                    height: '6px',
                    borderRadius: '999px',
                    background: 'rgba(255,255,255,0.07)',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: `${Math.max(4, pct)}%`,
                      height: '100%',
                      borderRadius: '999px',
                      background: 'linear-gradient(90deg, #10B981, #D4AF37)',
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

