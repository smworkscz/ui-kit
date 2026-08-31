import React from 'react';
import { AvatarStack, Avatar } from '@smworks-cz/ui-kit';

const label: React.CSSProperties = { fontSize: 12, opacity: 0.55, marginBottom: 8 };

export const Basic = () => (
  <AvatarStack max={3} size="md">
    <Avatar initials="JN" />
    <Avatar initials="PD" />
    <Avatar initials="KS" />
    <Avatar initials="MC" />
    <Avatar initials="TH" />
  </AvatarStack>
);

export const Sizes = () => (
  <div style={{ display: 'grid', gap: 20 }}>
    {(['2xs', 'xs', 'sm', 'md', 'lg'] as const).map((s) => (
      <AvatarStack key={s} max={4} size={s}>
        <Avatar initials="JN" />
        <Avatar initials="PD" />
        <Avatar initials="KS" />
        <Avatar initials="MC" />
        <Avatar initials="TH" />
      </AvatarStack>
    ))}
  </div>
);

export const Spacing = () => (
  <div style={{ display: 'grid', gap: 20 }}>
    {(['tight', 'normal', 'loose'] as const).map((s) => (
      <div key={s}>
        <div style={label}>{s}</div>
        <AvatarStack max={4} size="md" spacing={s}>
          <Avatar initials="JN" />
          <Avatar initials="PD" />
          <Avatar initials="KS" />
          <Avatar initials="MC" />
        </AvatarStack>
      </div>
    ))}
  </div>
);

export const Direction = () => (
  <div style={{ display: 'grid', gap: 20 }}>
    <div>
      <div style={label}>ltr</div>
      <AvatarStack max={4} size="md" direction="ltr">
        <Avatar initials="JN" />
        <Avatar initials="PD" />
        <Avatar initials="KS" />
        <Avatar initials="MC" />
      </AvatarStack>
    </div>
    <div>
      <div style={label}>rtl</div>
      <AvatarStack max={4} size="md" direction="rtl">
        <Avatar initials="JN" />
        <Avatar initials="PD" />
        <Avatar initials="KS" />
        <Avatar initials="MC" />
      </AvatarStack>
    </div>
  </div>
);

export const InTeamRow = () => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 12, maxWidth: 400 }}>
    <AvatarStack max={4} size="sm">
      <Avatar initials="JN" />
      <Avatar initials="PD" />
      <Avatar initials="KS" />
      <Avatar initials="MC" />
      <Avatar initials="TH" />
      <Avatar initials="LV" />
    </AvatarStack>
    <span style={{ fontSize: 14, opacity: 0.7 }}>6 členů týmu Realizace</span>
  </div>
);
