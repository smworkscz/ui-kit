import React from 'react';
import { Avatar, StatusBadge } from '@smworks-cz/ui-kit';

const row: React.CSSProperties = { display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' };

export const Basic = () => (
  <div style={row}>
    <Avatar initials="JN" />
    <Avatar initials="PD" />
    <Avatar initials="KS" />
    <Avatar initials="M" />
  </div>
);

export const Sizes = () => (
  <div style={row}>
    <Avatar initials="SM" size="2xs" />
    <Avatar initials="SM" size="xs" />
    <Avatar initials="SM" size="sm" />
    <Avatar initials="SM" size="md" />
    <Avatar initials="SM" size="lg" />
    <Avatar initials="SM" size="xl" />
  </div>
);

export const Shapes = () => (
  <div style={row}>
    <Avatar initials="DC" size="lg" borderRadius="4px" />
    <Avatar initials="DC" size="lg" borderRadius="8px" />
    <Avatar initials="DC" size="lg" borderRadius="16px" />
    <Avatar initials="DC" size="lg" borderRadius="50%" />
  </div>
);

export const InUserRow = () => (
  <div style={{ display: 'grid', gap: 16, maxWidth: 360 }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <Avatar initials="JN" size="md" borderRadius="50%" />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 14, fontWeight: 500 }}>Jana Nováková</div>
        <div style={{ fontSize: 13, opacity: 0.6 }}>jana.novakova@smworks.cz</div>
      </div>
      <StatusBadge status="online" />
    </div>
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <Avatar initials="PD" size="md" borderRadius="50%" />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 14, fontWeight: 500 }}>Petr Dvořák</div>
        <div style={{ fontSize: 13, opacity: 0.6 }}>petr.dvorak@smworks.cz</div>
      </div>
      <StatusBadge status="away" />
    </div>
  </div>
);
