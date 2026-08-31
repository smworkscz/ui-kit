import React from 'react';
import { StatusBadge, Avatar } from '@smworks-cz/ui-kit';

const row: React.CSSProperties = { display: 'flex', gap: 20, alignItems: 'center', flexWrap: 'wrap' };

export const Statuses = () => (
  <div style={row}>
    <StatusBadge status="online" label="Online" />
    <StatusBadge status="away" label="Pryč" />
    <StatusBadge status="busy" label="Nerušit" />
    <StatusBadge status="offline" label="Offline" />
  </div>
);

export const WithoutLabel = () => (
  <div style={row}>
    <StatusBadge status="online" />
    <StatusBadge status="away" />
    <StatusBadge status="busy" />
    <StatusBadge status="offline" />
  </div>
);

export const Sizes = () => (
  <div style={row}>
    <StatusBadge status="online" label="Malý" size="sm" />
    <StatusBadge status="online" label="Střední" size="md" />
    <StatusBadge status="online" label="Velký" size="lg" />
  </div>
);

export const CustomStatus = () => (
  <div style={row}>
    <StatusBadge status="streaming" color="#9C27B0" label="Živě" />
    <StatusBadge status="meeting" color="#2D7FF9" label="Na schůzce" />
    <StatusBadge status="vacation" color="#F5A623" label="Dovolená" />
  </div>
);

export const InUserList = () => (
  <div style={{ display: 'grid', gap: 14, maxWidth: 360 }}>
    {[
      { i: 'JN', n: 'Jana Nováková', s: 'online', l: 'Online' },
      { i: 'PD', n: 'Petr Dvořák', s: 'busy', l: 'Na schůzce' },
      { i: 'KS', n: 'Karel Svoboda', s: 'offline', l: 'Naposledy včera' },
    ].map((u) => (
      <div key={u.i} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <Avatar initials={u.i} size="sm" borderRadius="50%" />
        <span style={{ flex: 1, minWidth: 0, fontSize: 14 }}>{u.n}</span>
        <StatusBadge status={u.s} label={u.l} size="sm" />
      </div>
    ))}
  </div>
);
