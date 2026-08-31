import React from 'react';
import { Stat } from '@smworks-cz/ui-kit';
import {
  CurrencyCircleDollarIcon,
  ShoppingCartIcon,
  UsersIcon,
} from '@phosphor-icons/react';

// Stat is width:100% — its real usage is a KPI strip. auto-fit keeps the strip
// on one row in a wide card and folds it to one column in a narrow one.
const strip = (min: number): React.CSSProperties => ({
  display: 'grid',
  gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))`,
  gap: 12,
  width: '100%',
  maxWidth: 900,
});

export const KpiStrip = () => (
  <div style={strip(185)}>
    <Stat label="Tržby" value="812 400 Kč" change={15.3} trend="up" />
    <Stat label="Objednávky" value="508" change={9.8} trend="up" />
    <Stat label="Noví zákazníci" value="74" change={-4.2} trend="down" />
    <Stat label="Vratky" value="11" change={-21.4} trend="down" />
  </div>
);

export const WithIcons = () => (
  <div style={strip(250)}>
    <Stat
      label="Tržby za srpen"
      value="812 400 Kč"
      change={15.3}
      changeLabel="vs. červenec"
      trend="up"
      icon={<CurrencyCircleDollarIcon size={20} />}
    />
    <Stat
      label="Objednávky"
      value="508"
      change={9.8}
      changeLabel="vs. červenec"
      trend="up"
      icon={<ShoppingCartIcon size={20} />}
    />
    <Stat
      label="Noví zákazníci"
      value="74"
      change={-4.2}
      changeLabel="vs. červenec"
      trend="down"
      icon={<UsersIcon size={20} />}
    />
  </div>
);

export const Trends = () => (
  <div style={strip(230)}>
    <Stat label="Průměrná objednávka" value="1 598 Kč" change={8.2} trend="up" />
    <Stat label="Míra storna" value="2,4 %" change={-3.1} trend="down" />
    <Stat label="Otevřené reklamace" value="12" trend="neutral" helper="Beze změny od pondělí" />
  </div>
);

export const Loading = () => (
  <div style={strip(230)}>
    <Stat label="Tržby za srpen" value="812 400 Kč" change={15.3} loading />
    <Stat label="Objednávky" value="508" change={9.8} loading />
    <Stat label="Noví zákazníci" value="74" loading />
  </div>
);
