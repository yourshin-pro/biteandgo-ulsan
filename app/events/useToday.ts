'use client';

import { useEffect, useState } from 'react';

// Today as YYYY-MM-DD in Korea time. Starts with the build date so the server HTML matches, then updates in the browser.
const kst = () => new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10);
export function useToday(initial = '2026-12-18') {
  const [d, setD] = useState(initial);
  useEffect(() => setD(kst()), []);
  return d;
}
