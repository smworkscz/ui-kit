import React from 'react';
import { Skeleton } from '@smworks-cz/ui-kit';

// Skeleton defaults to width:100% / height:1em — a bare one renders as an
// almost invisible hairline. Every story here gives it explicit dimensions
// inside the layout it is standing in for.
const card: React.CSSProperties = {
  border: '1px solid rgba(0,0,0,0.08)',
  borderRadius: 12,
  padding: 20,
  width: '100%',
  maxWidth: 360,
  boxSizing: 'border-box',
};

const caption: React.CSSProperties = {
  fontFamily: "'Zalando Sans Expanded', sans-serif",
  fontSize: 11,
  textTransform: 'uppercase',
  letterSpacing: '0.03em',
  color: '#888888',
  marginBottom: 10,
};

export const CardLoading = () => (
  <div style={card}>
    <Skeleton variant="rect" width="100%" height={140} />
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '16px 0 14px' }}>
      <Skeleton variant="circle" width={40} height={40} />
      <div style={{ flex: 1 }}>
        <Skeleton variant="text" width="65%" height={14} />
        <div style={{ height: 8 }} />
        <Skeleton variant="text" width="40%" height={11} />
      </div>
    </div>
    <Skeleton variant="text" lines={3} height={11} />
  </div>
);

export const ListLoading = () => (
  <div style={{ ...card, padding: 0, overflow: 'hidden' }}>
    {[0, 1, 2].map((i) => (
      <div
        key={i}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          padding: '14px 16px',
          borderBottom: i < 2 ? '1px solid rgba(0,0,0,0.06)' : 'none',
        }}
      >
        <Skeleton variant="circle" width={36} height={36} />
        <div style={{ flex: 1 }}>
          <Skeleton variant="text" width="55%" height={13} />
          <div style={{ height: 7 }} />
          <Skeleton variant="text" width="80%" height={10} />
        </div>
        <Skeleton variant="rect" width={64} height={22} />
      </div>
    ))}
  </div>
);

export const Shapes = () => (
  <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap', alignItems: 'flex-start' }}>
    <div style={{ width: 180 }}>
      <div style={caption}>Text · 3 řádky</div>
      <Skeleton variant="text" lines={3} height={12} />
    </div>
    <div>
      <div style={caption}>Circle</div>
      <Skeleton variant="circle" width={56} height={56} />
    </div>
    <div style={{ width: 160 }}>
      <div style={caption}>Rect</div>
      <Skeleton variant="rect" width={160} height={96} />
    </div>
  </div>
);
