import { useEffect, useLayoutEffect } from 'react';

/** `useLayoutEffect` v prohlížeči, `useEffect` na serveru (bez SSR varování Reactu). */
export const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;
