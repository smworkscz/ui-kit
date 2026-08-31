import React from 'react';
import { ImageCropper } from '@smworks-cz/ui-kit';

const noop = () => {};

// Inline SVG (data URI) — the capture sandbox has no network.
const FOTO =
  'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4MDAiIGhlaWdodD0iNjAwIiB2aWV3Qm94PSIwIDAgODAwIDYwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJzIiB4MT0iMCIgeTE9IjAiIHgyPSIwIiB5Mj0iMSI+PHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iIzFGM0E1RiIvPjxzdG9wIG9mZnNldD0iNDUlIiBzdG9wLWNvbG9yPSIjRkY5RTVFIi8+PHN0b3Agb2Zmc2V0PSIxMDAlIiBzdG9wLWNvbG9yPSIjRkM0RjAwIi8+PC9saW5lYXJHcmFkaWVudD48L2RlZnM+PHJlY3Qgd2lkdGg9IjgwMCIgaGVpZ2h0PSI2MDAiIGZpbGw9InVybCgjcykiLz48Y2lyY2xlIGN4PSI1NjUiIGN5PSIyOTgiIHI9IjU2IiBmaWxsPSIjRkZFOUIwIiBvcGFjaXR5PSIwLjk1Ii8+PHBhdGggZD0iTTAgNDMwIEwxNTAgMzAwIEwyNjIgNDAyIEwzNjAgMzE2IEw1MDAgNDUyIEw2MjAgMzcyIEw4MDAgNDcwIEw4MDAgNjAwIEwwIDYwMCBaIiBmaWxsPSIjMkEyRTNCIi8+PHBhdGggZD0iTTAgNTAyIEwxODAgNDIwIEwzMzIgNTA2IEw0NzAgNDM2IEw2NDAgNTIyIEw4MDAgNDU2IEw4MDAgNjAwIEwwIDYwMCBaIiBmaWxsPSIjMTQxNjFGIi8+PC9zdmc+';

const frame: React.CSSProperties = { width: '100%', maxWidth: 420 };

export const Default = () => (
  <div style={frame}>
    <ImageCropper src={FOTO} onCrop={noop} onCancel={noop} />
  </div>
);

export const CircleAvatar = () => (
  <div style={frame}>
    <ImageCropper src={FOTO} shape="circle" onCrop={noop} onCancel={noop} />
  </div>
);

export const FixedRatio = () => (
  <div style={frame}>
    <ImageCropper src={FOTO} aspectRatio={16 / 9} minWidth={120} onCrop={noop} onCancel={noop} />
  </div>
);
