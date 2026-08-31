import React from 'react';
import { Calendar } from '@smworks-cz/ui-kit';

// Events are anchored to the running month so the "dnes" highlight and the
// event bars always land in the visible grid.
const now = new Date();
const Y = now.getFullYear();
const M = now.getMonth();
const d = (day: number) => new Date(Y, M, day);

const compactEvents = [
  { id: 'a', date: d(4), title: 'Porada obchodu', color: '#FC4F00' },
  { id: 'b', date: d(11), title: 'Inventura skladu', color: '#2D7FF9' },
  { id: 'c', date: d(11), title: 'Splatnost FA-2026-0142', color: '#EF3838' },
  { id: 'e', date: d(18), title: 'Školení BOZP', color: '#00A205' },
  { id: 'f', date: d(25), title: 'Uzávěrka měsíce', color: '#9C27B0' },
];

const fullEvents = [
  { id: '1', date: d(2), endDate: d(5), title: 'Veletrh For Arch', emoji: '📋', color: '#FC4F00' },
  { id: '2', date: d(3), title: 'Porada obchodu', color: '#2D7FF9' },
  { id: '3', date: d(9), endDate: d(10), title: 'Inventura skladu Brno', color: '#0a1e3d' },
  { id: '4', date: d(11), title: 'Splatnost FA-2026-0142', color: '#EF3838' },
  { id: '5', date: d(12), title: 'Anna Nová — dovolená', color: '#1565C0' },
  { id: '6', date: d(16), endDate: d(19), title: 'Petr Malý — dovolená', color: '#1565C0' },
  { id: '7', date: d(17), title: 'Školení BOZP', color: '#00A205' },
  { id: '8', date: d(23), title: 'Kontrola z ČOI', color: '#F5A623' },
  { id: '9', date: d(24), endDate: d(26), title: 'Uzávěrka měsíce', emoji: '📋', color: '#9C27B0' },
];

// The week view shows only the Mon–Sun window around `value`, so its events are
// pinned to that window instead of to fixed days of the month.
const monday = new Date(Y, M, now.getDate() - ((now.getDay() + 6) % 7));
const w = (offset: number) => new Date(Y, M, monday.getDate() + offset);

const weekEvents = [
  { id: 'w1', date: w(1), title: 'Porada obchodu', color: '#FC4F00' },
  { id: 'w2', date: w(2), title: 'Inventura skladu', color: '#2D7FF9' },
  { id: 'w3', date: w(3), title: 'Splatnost FA-2026-0142', color: '#EF3838' },
  { id: 'w4', date: w(3), title: 'Školení BOZP', color: '#00A205' },
  { id: 'w5', date: w(5), title: 'Uzávěrka týdne', color: '#9C27B0' },
];

export const Compact = () => (
  <Calendar value={d(11)} events={compactEvents} style={{ width: 340, maxWidth: '100%' }} />
);

export const WeekView = () => (
  <Calendar view="week" value={w(3)} events={weekEvents} style={{ width: 340, maxWidth: '100%' }} />
);

export const FullSize = () => (
  <div style={{ width: '100%', maxWidth: 860 }}>
    <Calendar fullSize value={d(11)} events={fullEvents} maxEventsPerDay={3} />
  </div>
);
