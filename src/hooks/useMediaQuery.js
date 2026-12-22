import { useSyncExternalStore } from 'react';

// Same breakpoint as the portal drawer (components/PortalLayout.css): phones and small tablets.
export const NARROW_SCREEN = '(max-width: 900px)';

// true while the screen matches the CSS media query. Pages use inline styles, which can't hold
// @media rules, so they pick the narrow layout with this: const narrow = useMediaQuery(NARROW_SCREEN);
export function useMediaQuery(query) {
  return useSyncExternalStore(
    (onChange) => {
      const list = window.matchMedia(query);
      list.addEventListener('change', onChange);
      return () => list.removeEventListener('change', onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}
