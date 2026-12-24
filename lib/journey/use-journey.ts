'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { JourneyController } from './controller';

export function useJourney(reduced: boolean) {
  const [journey] = useState(() => new JourneyController());
  const snapshot = useSyncExternalStore(journey.subscribe, journey.getSnapshot, journey.getServerSnapshot);
  useEffect(() => journey.mount(), [journey]);
  useEffect(() => journey.setReduced(reduced), [journey, reduced]);
  return { journey, chapter: snapshot < 0 ? -1 : snapshot % 8, started: snapshot >= 8, ending: snapshot >= 16, initialized: snapshot >= 0 };
}
