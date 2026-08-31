import React from 'react';
import { Pagination } from '@smworks-cz/ui-kit';

const noop = () => {};

const label: React.CSSProperties = {
  fontFamily: "'Zalando Sans Expanded', sans-serif",
  fontSize: 11,
  fontWeight: 500,
  textTransform: 'uppercase',
  letterSpacing: '0.04em',
  color: 'rgba(0,0,0,0.45)',
  marginBottom: 8,
};

export const Basic = () => <Pagination page={5} totalPages={20} onChange={noop} />;

export const Sizes = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
    <div>
      <div style={label}>Malá</div>
      <Pagination page={3} totalPages={12} onChange={noop} size="sm" />
    </div>
    <div>
      <div style={label}>Střední</div>
      <Pagination page={3} totalPages={12} onChange={noop} size="md" />
    </div>
    <div>
      <div style={label}>Velká</div>
      <Pagination page={3} totalPages={12} onChange={noop} size="lg" />
    </div>
  </div>
);

export const FewPages = () => <Pagination page={2} totalPages={4} onChange={noop} />;

export const MoreSiblings = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
    <div>
      <div style={label}>siblings = 0</div>
      <Pagination page={9} totalPages={40} onChange={noop} siblings={0} />
    </div>
    <div>
      <div style={label}>siblings = 2</div>
      <Pagination page={9} totalPages={40} onChange={noop} siblings={2} />
    </div>
  </div>
);
